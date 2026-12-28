import { NextRequest, NextResponse } from 'next/server';
import { revokeAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  await revokeAdminSession(req);
  return NextResponse.json(
    { ok: true },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
