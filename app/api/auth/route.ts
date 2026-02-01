import { NextRequest, NextResponse } from 'next/server';
import { authenticate, logout, isAuthenticated } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const { pin, action } = await request.json();

  if (action === 'logout') {
    await logout();
    return NextResponse.json({ success: true });
  }

  if (!pin) {
    return NextResponse.json({ error: 'PIN is required' }, { status: 400 });
  }

  const success = await authenticate(pin);

  if (success) {
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: 'Invalid PIN' }, { status: 401 });
}

export async function GET() {
  const authenticated = await isAuthenticated();
  return NextResponse.json({ authenticated });
}
