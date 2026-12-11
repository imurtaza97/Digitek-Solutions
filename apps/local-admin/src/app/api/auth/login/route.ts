import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getIronSession } from 'iron-session';
import { connectToDatabase, AdminModel, ensureFirstAdmin } from '@digitek/database';
import { adminLoginSchema } from '@digitek/shared';
import { getSessionOptions, SessionData } from '@/lib/session';

// In-memory sliding-window brute force rate limiter
interface RateLimitRecord {
  attempts: number;
  resetAt: number;
}
const loginRateLimitMap = new Map<string, RateLimitRecord>();

function getClientIdentifier(req: NextRequest, username: string): string {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    '127.0.0.1';
  return `${ip}:${username.toLowerCase()}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = adminLoginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid username or password format' },
        { status: 400 }
      );
    }

    const { username, password } = parsed.data;
    const clientKey = getClientIdentifier(req, username);
    const now = Date.now();

    // Check rate limit: max 5 attempts per 15 minutes
    const record = loginRateLimitMap.get(clientKey);
    if (record && now < record.resetAt && record.attempts >= 5) {
      const waitMinutes = Math.ceil((record.resetAt - now) / 60000);
      return NextResponse.json(
        {
          error: `Too many failed login attempts. Please try again in ${waitMinutes} minute(s).`,
        },
        { status: 429 }
      );
    }

    await connectToDatabase();

    // Auto-seed first admin from environment variables if admin collection is empty
    const adminCount = await AdminModel.countDocuments();
    if (adminCount === 0) {
      await ensureFirstAdmin();
    }

    const admin = await AdminModel.findOne({
      $or: [{ username }, { email: username.toLowerCase() }],
      status: 'ACTIVE',
    });

    if (!admin) {
      const existing = loginRateLimitMap.get(clientKey);
      if (!existing || now > existing.resetAt) {
        loginRateLimitMap.set(clientKey, { attempts: 1, resetAt: now + 15 * 60 * 1000 });
      } else {
        existing.attempts += 1;
      }
      return NextResponse.json(
        { error: 'Invalid administrative credentials' },
        { status: 401 }
      );
    }

    const isValid = await admin.comparePassword(password);
    if (!isValid) {
      const existing = loginRateLimitMap.get(clientKey);
      if (!existing || now > existing.resetAt) {
        loginRateLimitMap.set(clientKey, { attempts: 1, resetAt: now + 15 * 60 * 1000 });
      } else {
        existing.attempts += 1;
      }
      return NextResponse.json(
        { error: 'Invalid administrative credentials' },
        { status: 401 }
      );
    }

    // Login successful: reset rate limit attempts for this client
    loginRateLimitMap.delete(clientKey);

    // Update last login
    admin.lastLoginAt = new Date();
    await admin.save();

    // Set iron-session cookie
    const cookieStore = await cookies();
    const session = await getIronSession<SessionData>(cookieStore, getSessionOptions());
    session.isLoggedIn = true;
    session.adminId = admin._id.toString();
    session.username = admin.username;
    session.email = admin.email;
    session.fullName = admin.fullName || admin.username;
    await session.save();

    return NextResponse.json({
      success: true,
      user: {
        username: admin.username,
        email: admin.email,
        fullName: admin.fullName || admin.username,
      },
    });
  } catch (error: unknown) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'An unexpected authentication error occurred' },
      { status: 500 }
    );
  }
}
