import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { requireAuth } from '@/lib/auth';
import { connectToDatabase, AdminModel } from '@digitek/database';
import { createAdminSchema } from '@digitek/shared';

export async function GET() {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const admins = await AdminModel.find()
      .select('-passwordHash')
      .populate('createdBy', 'fullName username email')
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(admins);
  } catch (error) {
    console.error('Fetch admins error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch administrators' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = createAdminSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, username, email, password, status } = parsed.data;

    await connectToDatabase();

    // Check if username or email is already taken
    const existing = await AdminModel.findOne({
      $or: [{ username }, { email }],
    });

    if (existing) {
      const conflictField =
        existing.username.toLowerCase() === username.toLowerCase()
          ? 'Username'
          : 'Email';
      return NextResponse.json(
        { error: `${conflictField} is already registered to another administrator` },
        { status: 409 }
      );
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    const newAdmin = await AdminModel.create({
      fullName,
      username,
      email,
      passwordHash,
      status,
      createdBy: session.adminId, // Track which admin created this administrator
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Administrator account created successfully',
        admin: {
          _id: newAdmin._id,
          fullName: newAdmin.fullName,
          username: newAdmin.username,
          email: newAdmin.email,
          status: newAdmin.status,
          createdBy: session.adminId,
          createdAt: newAdmin.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create admin error:', error);
    return NextResponse.json(
      { error: 'Failed to create administrator account' },
      { status: 500 }
    );
  }
}
