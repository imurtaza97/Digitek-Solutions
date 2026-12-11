import { cookies } from 'next/headers';
import { getIronSession } from 'iron-session';
import { getSessionOptions, SessionData, defaultSession } from './session';

export async function getSession() {
  const cookieStore = await cookies();
  const session = await getIronSession<SessionData>(cookieStore, getSessionOptions());
  if (!session.isLoggedIn) {
    return defaultSession;
  }
  return session;
}

export async function requireAuth() {
  const session = await getSession();
  if (!session.isLoggedIn) {
    return null;
  }
  return session;
}

export async function triggerRevalidation(tags?: string[], paths?: string[]) {
  try {
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');
    const secret = process.env.REVALIDATION_SECRET_TOKEN;

    if (!secret) {
      console.warn('Revalidation secret token is not defined. Skipping remote revalidation.');
      return;
    }

    await fetch(`${siteUrl}/api/revalidate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${secret}`,
      },
      body: JSON.stringify({ tags, paths }),
      cache: 'no-store',
    });
  } catch (error) {
    console.error('Remote cache revalidation call failed:', error);
  }
}
