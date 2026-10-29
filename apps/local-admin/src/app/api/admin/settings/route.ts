import { NextRequest, NextResponse } from 'next/server';
import { requireAuth, triggerRevalidation } from '@/lib/auth';
import { connectToDatabase, BusinessSettingsModel } from '@digitek/database';
import { businessSettingsSchema } from '@digitek/shared';

export async function GET() {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await connectToDatabase();
  const settings = await BusinessSettingsModel.findOne().lean();
  return NextResponse.json(settings);
}

export async function PUT(req: NextRequest) {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = businessSettingsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const settings = await BusinessSettingsModel.findOneAndUpdate(
      {},
      parsed.data,
      { new: true, upsert: true }
    );

    await triggerRevalidation(['settings'], ['/', '/about', '/contact']);

    return NextResponse.json({ success: true, settings });
  } catch (error) {
    console.error('Update settings error:', error);
    return NextResponse.json(
      { error: 'Failed to update business settings' },
      { status: 500 }
    );
  }
}
