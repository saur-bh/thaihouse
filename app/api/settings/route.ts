import { NextRequest, NextResponse } from 'next/server';
import { normalizeStudioSettings } from '@/lib/site-settings';
import { readStudioSettings, writeStudioSettings } from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const settings = await readStudioSettings();
  return NextResponse.json(
    { settings },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function PUT(req: NextRequest) {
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
    const saved = await writeStudioSettings(normalized);
    return NextResponse.json(
      { settings: saved, saved: true },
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
