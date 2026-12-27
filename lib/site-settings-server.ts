import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  DEFAULT_STUDIO_SETTINGS,
  normalizeStudioSettings,
  type StudioSettings,
} from './site-settings';

export type StorageMode = 'kv' | 'file' | 'tmp';

const SETTINGS_DIR = path.join(process.cwd(), 'data');
const SETTINGS_FILE = path.join(SETTINGS_DIR, 'site-settings.json');
const TMP_FALLBACK_FILE = path.join(os.tmpdir(), 'thaihaus-site-settings.json');
const KV_KEY = 'thaihaus:site-settings';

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

async function readFromKv(): Promise<StudioSettings | null> {
  const kv = getKvConfig();
  if (!kv) return null;
  try {
    const res = await fetch(`${kv.url}/get/${encodeURIComponent(KV_KEY)}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${kv.token}` },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (typeof data.result !== 'string' || !data.result) return null;
    return normalizeStudioSettings(JSON.parse(data.result));
  } catch {
    return null;
  }
}

async function writeToKv(payload: string): Promise<boolean> {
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
      body: JSON.stringify(['SET', KV_KEY, payload]),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function tryReadSettingsFile(filePath: string): Promise<StudioSettings | null> {
  try {
    const raw = await readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return normalizeStudioSettings(parsed);
  } catch {
    return null;
  }
}

async function atomicWriteJson(filePath: string, payload: string): Promise<void> {
  const dir = path.dirname(filePath);
  await mkdir(dir, { recursive: true });
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tempPath, payload, 'utf8');
  await rename(tempPath, filePath);
}

export async function readStudioSettingsWithMeta(): Promise<{
  settings: StudioSettings;
  storageMode: StorageMode;
}> {
  const kvSettings = await readFromKv();
  if (kvSettings) {
    return { settings: kvSettings, storageMode: 'kv' };
  }

  const [primary, fallback] = await Promise.all([
    tryReadSettingsFile(SETTINGS_FILE),
    tryReadSettingsFile(TMP_FALLBACK_FILE),
  ]);

  if (primary && fallback) {
    if (Date.parse(fallback.updatedAt) > Date.parse(primary.updatedAt)) {
      return { settings: fallback, storageMode: 'tmp' };
    }
    return { settings: primary, storageMode: getKvConfig() ? 'kv' : 'file' };
  }
  if (primary) {
    return { settings: primary, storageMode: getKvConfig() ? 'kv' : 'file' };
  }
  if (fallback) {
    return { settings: fallback, storageMode: 'tmp' };
  }
  return {
    settings: DEFAULT_STUDIO_SETTINGS,
    storageMode: getKvConfig() ? 'kv' : 'file',
  };
}

export async function readStudioSettings(): Promise<StudioSettings> {
  const { settings } = await readStudioSettingsWithMeta();
  return settings;
}

export async function writeStudioSettingsWithMeta(
  next: StudioSettings
): Promise<{ settings: StudioSettings; storageMode: StorageMode }> {
  const normalized = normalizeStudioSettings({
    ...next,
    updatedAt: new Date().toISOString(),
  });
  const payload = JSON.stringify(normalized, null, 2);

  if (await writeToKv(payload)) {
    return { settings: normalized, storageMode: 'kv' };
  }

  try {
    await atomicWriteJson(SETTINGS_FILE, payload);
    return { settings: normalized, storageMode: 'file' };
  } catch {
    await atomicWriteJson(TMP_FALLBACK_FILE, payload);
    return { settings: normalized, storageMode: 'tmp' };
  }
}

export async function writeStudioSettings(
  next: StudioSettings
): Promise<StudioSettings> {
  const { settings } = await writeStudioSettingsWithMeta(next);
  return settings;
}
