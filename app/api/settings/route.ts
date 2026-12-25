import { NextRequest, NextResponse } from 'next/server';
import { normalizeStudioSettings } from '@/lib/site-settings';
import { readStudioSettings, writeStudioSettings } from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const settings = await readStudioSettings();
  return NextResponse.json({ settings });
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const candidate = body && typeof body === 'object' && 'settings' in body ? body.settings : body;
    const normalized = normalizeStudioSettings(candidate);
    const saved = await writeStudioSettings(normalized);
    return NextResponse.json({ settings: saved, saved: true });
  } catch {
    return NextResponse.json(
      { error: 'Invalid settings payload or unable to persist settings.' },
      { status: 400 }
    );
  }
}
