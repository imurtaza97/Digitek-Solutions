import { SessionOptions } from 'iron-session';

export interface SessionData {
  isLoggedIn: boolean;
  adminId: string;
  username: string;
  email: string;
  fullName?: string;
}

export const defaultSession: SessionData = {
  isLoggedIn: false,
  adminId: '',
  username: '',
  email: '',
  fullName: '',
};

export function getSessionOptions(): SessionOptions {
  const sessionSecret = process.env.SESSION_SECRET;

  if (!sessionSecret || sessionSecret.length < 32) {
    throw new Error(
      'FATAL: SESSION_SECRET environment variable must be set and at least 32 characters long.'
    );
  }

  return {
    password: sessionSecret,
    cookieName: 'digitek_admin_session',
    cookieOptions: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7, // 7 days
      sameSite: 'lax',
    },
  };
}
