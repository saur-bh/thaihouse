import { NextRequest, NextResponse } from 'next/server';
import {
  checkLoginRateLimit,
  clearFailedLogins,
  createAdminSessionToken,
  getAdminAuthStatus,
  getClientIp,
  recordFailedLogin,
  verifyAdminCredentials,
} from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const status = await getAdminAuthStatus();
  if (!status.configured) {
    return NextResponse.json(
      { error: 'Admin access has not been set up yet.' },
      { status: 409, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const ip = getClientIp(req);
  const limit = checkLoginRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed attempts. Please try again in ${limit.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: {
          'Cache-Control': 'no-store',
          'Retry-After': String(limit.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const username =
    body && typeof body === 'object' && 'username' in body
      ? String((body as { username: unknown }).username ?? '')
      : '';
  const password =
    body && typeof body === 'object' && 'password' in body
      ? String((body as { password: unknown }).password ?? '')
      : '';

  if (!username.trim() || !password) {
    return NextResponse.json(
      { error: 'Please enter both username and password.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const verified = await verifyAdminCredentials(username, password);
  if (!verified.valid || !verified.username) {
    recordFailedLogin(ip);
    return NextResponse.json(
      { error: 'Invalid username or password.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  clearFailedLogins(ip);
  const { token, expiresAt } = await createAdminSessionToken(verified.username);
  return NextResponse.json(
    {
      authenticated: true,
      username: verified.username,
      token,
      expiresAt,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
