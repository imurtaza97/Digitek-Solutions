import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getIronSession } from 'iron-session';
import { connectToDatabase, AdminModel } from '@digitek/database';
import { adminLoginSchema } from '@digitek/shared';
import { sessionOptions, SessionData } from '@/lib/session';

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

    await connectToDatabase();

    const admin = await AdminModel.findOne({
      $or: [{ username }, { email: username.toLowerCase() }],
      status: 'ACTIVE',
    });

    if (!admin) {
      return NextResponse.json(
        { error: 'Invalid administrative credentials' },
        { status: 401 }
      );
    }

    const isValid = await admin.comparePassword(password);
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid administrative credentials' },
        { status: 401 }
      );
    }

    // Update last login
    admin.lastLoginAt = new Date();
    await admin.save();

    // Set iron-session cookie
    const cookieStore = await cookies();
    const session = await getIronSession<SessionData>(cookieStore, sessionOptions);
    session.isLoggedIn = true;
    session.adminId = admin._id.toString();
    session.username = admin.username;
    session.email = admin.email;
    await session.save();

    return NextResponse.json({
      success: true,
      user: {
        username: admin.username,
        email: admin.email,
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
