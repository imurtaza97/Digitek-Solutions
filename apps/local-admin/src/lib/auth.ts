import { cookies } from 'next/headers';
import { getIronSession } from 'iron-session';
import { sessionOptions, SessionData, defaultSession } from './session';

export async function getSession() {
  const cookieStore = await cookies();
  const session = await getIronSession<SessionData>(cookieStore, sessionOptions);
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
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const secret =
      process.env.REVALIDATION_SECRET_TOKEN || 'local_revalidation_secret_key_123';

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
