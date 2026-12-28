import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSessionRequest } from '@/lib/admin-auth';
import { normalizeStudioSettings } from '@/lib/site-settings';
import {
  readStudioSettingsWithMeta,
  writeStudioSettingsWithMeta,
} from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { settings, storageMode } = await readStudioSettingsWithMeta();
  const session = await verifyAdminSessionRequest(req);
  return NextResponse.json(
    session.authenticated ? { settings, storageMode } : { settings },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function PUT(req: NextRequest) {
  const session = await verifyAdminSessionRequest(req);
  if (!session.authenticated) {
    return NextResponse.json(
      { error: 'Unauthorized. Please sign in as admin.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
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

  try {
    const candidate =
      body && typeof body === 'object' && 'settings' in body
        ? (body as { settings: unknown }).settings
        : body;
    const normalized = normalizeStudioSettings(candidate);
    const { settings: saved, storageMode } = await writeStudioSettingsWithMeta(
      normalized
    );
    return NextResponse.json(
      { settings: saved, saved: true, storageMode },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Failed to persist studio settings:', err);
    return NextResponse.json(
      { error: 'Server storage is temporarily unavailable.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
