import { NextRequest, NextResponse } from 'next/server';
import {
  createAdminSessionToken,
  setupInitialAdminCredentials,
} from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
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
  const confirmPassword =
    body && typeof body === 'object' && 'confirmPassword' in body
      ? String((body as { confirmPassword: unknown }).confirmPassword ?? '')
      : password;

  if (password !== confirmPassword) {
    return NextResponse.json(
      { error: 'Passwords do not match.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const result = await setupInitialAdminCredentials(username, password);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const { token, expiresAt } = await createAdminSessionToken(result.username);
  return NextResponse.json(
    {
      authenticated: true,
      username: result.username,
      token,
      expiresAt,
    },
    { status: 201, headers: { 'Cache-Control': 'no-store' } }
  );
}
