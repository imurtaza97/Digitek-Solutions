import { SessionOptions } from 'iron-session';

export interface SessionData {
  isLoggedIn: boolean;
  adminId: string;
  username: string;
  email: string;
}

export const defaultSession: SessionData = {
  isLoggedIn: false,
  adminId: '',
  username: '',
  email: '',
};

export const sessionOptions: SessionOptions = {
  password:
    process.env.SESSION_SECRET ||
    'complex_password_at_least_32_characters_long_for_digitek_solutions_viramgam',
  cookieName: 'digitek_admin_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7, // 7 days
    sameSite: 'lax',
  },
};
