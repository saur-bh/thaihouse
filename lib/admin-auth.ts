import crypto from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { NextRequest } from 'next/server';

const AUTH_DIR = path.join(process.cwd(), 'data');
const AUTH_FILE = path.join(AUTH_DIR, 'admin-auth.json');
const TMP_AUTH_FILE = path.join(os.tmpdir(), 'thaihaus-admin-auth.json');
const KV_AUTH_KEY = 'thaihaus:admin-auth';

const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_LOGINS = 8;
const SCRYPT_KEY_LEN = 64;
const SCRYPT_PARAMS: crypto.ScryptOptions = { N: 16384, r: 8, p: 1 };

export type AdminAuthSource = 'env' | 'claimed' | 'unconfigured';

export interface AdminAuthStatus {
  configured: boolean;
  source: AdminAuthSource;
}

interface StoredAdminCredential {
  username: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

interface SessionPayload {
  sub: string;
  jti: string;
  exp: number;
  ver: string;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface AdminAuthGlobalState {
  sessionSecret: Buffer;
  revokedTokens: Map<string, number>;
  loginAttempts: Map<string, RateLimitEntry>;
  setupInFlight: boolean;
}

const globalForAuth = globalThis as typeof globalThis & {
  __thaihausAdminAuthState?: AdminAuthGlobalState;
};

function getAuthState(): AdminAuthGlobalState {
  if (!globalForAuth.__thaihausAdminAuthState) {
    globalForAuth.__thaihausAdminAuthState = {
      sessionSecret: crypto.randomBytes(32),
      revokedTokens: new Map(),
      loginAttempts: new Map(),
      setupInFlight: false,
    };
  }
  return globalForAuth.__thaihausAdminAuthState;
}

function getSigningKey(): Buffer {
  const configured = (process.env.SESSION_SECRET || '').trim();
  if (configured.length >= 16) {
    return crypto.createHash('sha256').update(configured).digest();
  }
  return getAuthState().sessionSecret;
}

function getKvConfig(): { url: string; token: string } | null {
  const rawUrl = (
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    ''
  ).trim();
  const token = (
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    ''
  ).trim();
  if (!rawUrl || !token) return null;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    return { url: rawUrl.replace(/\/+$/, ''), token };
  } catch {
    return null;
  }
}

function getEnvCredentials(): { username: string; password: string } | null {
  const password = process.env.ADMIN_PASSWORD;
  if (typeof password !== 'string' || password.length === 0) {
    return null;
  }
  const username = (process.env.ADMIN_USERNAME || 'admin').trim() || 'admin';
  return { username, password };
}

function isValidStoredCredential(value: unknown): value is StoredAdminCredential {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<StoredAdminCredential>;
  return (
    typeof v.username === 'string' &&
    v.username.trim().length > 0 &&
    typeof v.salt === 'string' &&
    v.salt.length >= 16 &&
    typeof v.passwordHash === 'string' &&
    v.passwordHash.length >= 64 &&
    typeof v.createdAt === 'string' &&
    typeof v.updatedAt === 'string'
  );
}

async function readCredentialFromKv(): Promise<StoredAdminCredential | null> {
  const kv = getKvConfig();
  if (!kv) return null;
  try {
    const res = await fetch(`${kv.url}/get/${encodeURIComponent(KV_AUTH_KEY)}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${kv.token}` },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (typeof data.result !== 'string' || !data.result) return null;
    const parsed: unknown = JSON.parse(data.result);
    return isValidStoredCredential(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function writeCredentialToKv(payload: string): Promise<boolean> {
  const kv = getKvConfig();
  if (!kv) return false;
  try {
    const res = await fetch(kv.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kv.token}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
      body: JSON.stringify(['SET', KV_AUTH_KEY, payload]),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function tryReadCredentialFile(
  filePath: string
): Promise<StoredAdminCredential | null> {
  try {
    const raw = await readFile(filePath, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    return isValidStoredCredential(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function atomicWriteCredentialFile(
  filePath: string,
  payload: string
): Promise<void> {
  const dir = path.dirname(filePath);
  await mkdir(dir, { recursive: true });
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tempPath, payload, { encoding: 'utf8', mode: 0o600 });
  await rename(tempPath, filePath);
}

async function readStoredCredential(): Promise<StoredAdminCredential | null> {
  const kvCred = await readCredentialFromKv();
  if (kvCred) return kvCred;

  const [primary, fallback] = await Promise.all([
    tryReadCredentialFile(AUTH_FILE),
    tryReadCredentialFile(TMP_AUTH_FILE),
  ]);

  if (primary && fallback) {
    return Date.parse(fallback.updatedAt) > Date.parse(primary.updatedAt)
      ? fallback
      : primary;
  }
  return primary ?? fallback ?? null;
}

function sha256Buffer(input: string): Buffer {
  return crypto.createHash('sha256').update(input, 'utf8').digest();
}

function timingSafeEqualString(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

function scryptHash(password: string, saltHex: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    crypto.scrypt(
      password,
      Buffer.from(saltHex, 'hex'),
      SCRYPT_KEY_LEN,
      SCRYPT_PARAMS,
      (err, derivedKey) => {
        if (err) reject(err);
        else resolve(derivedKey);
      }
    );
  });
}

async function getCredentialVersion(): Promise<string> {
  const envCred = getEnvCredentials();
  if (envCred) {
    return crypto
      .createHash('sha256')
      .update(`env:${envCred.username}:${envCred.password}`)
      .digest('base64url')
      .slice(0, 16);
  }
  const stored = await readStoredCredential();
  if (!stored) return 'none';
  return crypto
    .createHash('sha256')
    .update(`claimed:${stored.username}:${stored.passwordHash}:${stored.updatedAt}`)
    .digest('base64url')
    .slice(0, 16);
}

export async function getAdminAuthStatus(): Promise<AdminAuthStatus> {
  if (getEnvCredentials()) {
    return { configured: true, source: 'env' };
  }
  const stored = await readStoredCredential();
  if (stored) {
    return { configured: true, source: 'claimed' };
  }
  return { configured: false, source: 'unconfigured' };
}

export async function setupInitialAdminCredentials(
  rawUsername: string,
  rawPassword: string
): Promise<
  | { ok: true; username: string }
  | { ok: false; status: number; error: string }
> {
  const state = getAuthState();
  if (state.setupInFlight) {
    return {
      ok: false,
      status: 409,
      error: 'Admin setup is already in progress.',
    };
  }

  state.setupInFlight = true;
  try {
    const status = await getAdminAuthStatus();
    if (status.configured) {
      return {
        ok: false,
        status: 409,
        error: 'Admin credentials are already configured.',
      };
    }

    const username = rawUsername.trim();
    if (username.length < 2 || username.length > 64) {
      return {
        ok: false,
        status: 400,
        error: 'Username must be between 2 and 64 characters.',
      };
    }
    if (!/^[a-zA-Z0-9._@-]+$/.test(username)) {
      return {
        ok: false,
        status: 400,
        error: 'Username may only contain letters, numbers, dots, underscores, @, or hyphens.',
      };
    }
    if (rawPassword.length < 6 || rawPassword.length > 128) {
      return {
        ok: false,
        status: 400,
        error: 'Password must be between 6 and 128 characters.',
      };
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const derived = await scryptHash(rawPassword, salt);
    const now = new Date().toISOString();
    const record: StoredAdminCredential = {
      username,
      salt,
      passwordHash: derived.toString('hex'),
      createdAt: now,
      updatedAt: now,
    };
    const payload = JSON.stringify(record, null, 2);

    const savedKv = await writeCredentialToKv(payload);
    if (!savedKv) {
      try {
        await atomicWriteCredentialFile(AUTH_FILE, payload);
      } catch {
        await atomicWriteCredentialFile(TMP_AUTH_FILE, payload);
      }
    }

    return { ok: true, username };
  } finally {
    state.setupInFlight = false;
  }
}

export async function verifyAdminCredentials(
  rawUsername: string,
  rawPassword: string
): Promise<{ valid: boolean; username: string | null }> {
  const username = rawUsername.trim();
  if (!username || !rawPassword) {
    return { valid: false, username: null };
  }

  const envCred = getEnvCredentials();
  if (envCred) {
    const userOk = timingSafeEqualString(username, envCred.username);
    const passOk = timingSafeEqualString(rawPassword, envCred.password);
    return userOk && passOk
      ? { valid: true, username: envCred.username }
      : { valid: false, username: null };
  }

  const stored = await readStoredCredential();
  if (!stored) {
    return { valid: false, username: null };
  }

  const userOk = timingSafeEqualString(username, stored.username);
  const derived = await scryptHash(rawPassword, stored.salt);
  const expected = Buffer.from(stored.passwordHash, 'hex');
  const passOk =
    derived.length === expected.length &&
    crypto.timingSafeEqual(derived, expected);

  return userOk && passOk
    ? { valid: true, username: stored.username }
    : { valid: false, username: null };
}

function signTokenPayload(encodedPayload: string): string {
  return crypto
    .createHmac('sha256', getSigningKey())
    .update(encodedPayload)
    .digest('base64url');
}

function pruneRevokedTokens(): void {
  const now = Date.now();
  const { revokedTokens } = getAuthState();
  for (const [jti, exp] of revokedTokens.entries()) {
    if (exp <= now) revokedTokens.delete(jti);
  }
}

export async function createAdminSessionToken(username: string): Promise<{
  token: string;
  expiresAt: string;
}> {
  pruneRevokedTokens();
  const exp = Date.now() + SESSION_TTL_MS;
  const ver = await getCredentialVersion();
  const payload: SessionPayload = {
    sub: username,
    jti: crypto.randomBytes(16).toString('base64url'),
    exp,
    ver,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url'
  );
  const signature = signTokenPayload(encoded);
  return {
    token: `${encoded}.${signature}`,
    expiresAt: new Date(exp).toISOString(),
  };
}

function extractBearerToken(req: NextRequest): string | null {
  const header = req.headers.get('authorization');
  if (!header) return null;
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  const token = match[1].trim();
  return token.length > 0 ? token : null;
}

export async function verifyAdminSessionRequest(
  req: NextRequest
): Promise<{ authenticated: true; username: string; jti: string; exp: number } | { authenticated: false }> {
  const token = extractBearerToken(req);
  if (!token) return { authenticated: false };

  const parts = token.split('.');
  if (parts.length !== 2) return { authenticated: false };

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return { authenticated: false };

  const expectedSig = signTokenPayload(encodedPayload);
  if (!timingSafeEqualString(providedSig, expectedSig)) {
    return { authenticated: false };
  }

  let payload: SessionPayload;
  try {
    const parsed: unknown = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    );
    if (!parsed || typeof parsed !== 'object') return { authenticated: false };
    const p = parsed as Partial<SessionPayload>;
    if (
      typeof p.sub !== 'string' ||
      typeof p.jti !== 'string' ||
      typeof p.exp !== 'number' ||
      typeof p.ver !== 'string'
    ) {
      return { authenticated: false };
    }
    payload = p as SessionPayload;
  } catch {
    return { authenticated: false };
  }

  if (payload.exp <= Date.now()) {
    return { authenticated: false };
  }

  pruneRevokedTokens();
  if (getAuthState().revokedTokens.has(payload.jti)) {
    return { authenticated: false };
  }

  const currentVer = await getCredentialVersion();
  if (currentVer === 'none' || !timingSafeEqualString(payload.ver, currentVer)) {
    return { authenticated: false };
  }

  return {
    authenticated: true,
    username: payload.sub,
    jti: payload.jti,
    exp: payload.exp,
  };
}

export async function revokeAdminSession(req: NextRequest): Promise<void> {
  const session = await verifyAdminSessionRequest(req);
  if (!session.authenticated) return;
  pruneRevokedTokens();
  getAuthState().revokedTokens.set(session.jti, session.exp);
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  return realIp || 'unknown';
}

function pruneRateLimits(): void {
  const now = Date.now();
  const { loginAttempts } = getAuthState();
  for (const [key, entry] of loginAttempts.entries()) {
    if (entry.resetAt <= now) loginAttempts.delete(key);
  }
}

export function checkLoginRateLimit(key: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  pruneRateLimits();
  const entry = getAuthState().loginAttempts.get(key);
  if (!entry || entry.count < MAX_FAILED_LOGINS) {
    return { allowed: true, retryAfterSeconds: 0 };
  }
  const retryAfterSeconds = Math.max(
    1,
    Math.ceil((entry.resetAt - Date.now()) / 1000)
  );
  return { allowed: false, retryAfterSeconds };
}

export function recordFailedLogin(key: string): void {
  pruneRateLimits();
  const { loginAttempts } = getAuthState();
  const now = Date.now();
  const existing = loginAttempts.get(key);
  if (!existing || existing.resetAt <= now) {
    loginAttempts.set(key, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    return;
  }
  existing.count += 1;
}

export function clearFailedLogins(key: string): void {
  getAuthState().loginAttempts.delete(key);
}
