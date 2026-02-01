import { cookies } from 'next/headers';

const AUTH_COOKIE_NAME = 'expense_auth';
const COOKIE_MAX_AGE = 30 * 24 * 60 * 60; // 30 days

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get(AUTH_COOKIE_NAME);
  return authCookie?.value === 'authenticated';
}

export async function authenticate(pin: string): Promise<boolean> {
  const correctPin = process.env.AUTH_PIN || '1234';

  if (pin === correctPin) {
    const cookieStore = await cookies();
    cookieStore.set(AUTH_COOKIE_NAME, 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: COOKIE_MAX_AGE,
      path: '/'
    });
    return true;
  }

  return false;
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE_NAME);
}
