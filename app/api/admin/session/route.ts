import { NextRequest, NextResponse } from 'next/server';
import {
  getAdminAuthStatus,
  verifyAdminSessionRequest,
} from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const status = await getAdminAuthStatus();
  const session = await verifyAdminSessionRequest(req);

  if (session.authenticated) {
    return NextResponse.json(
      {
        configured: status.configured,
        source: status.source,
        authenticated: true,
        username: session.username,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return NextResponse.json(
    {
      configured: status.configured,
      source: status.source,
      authenticated: false,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
