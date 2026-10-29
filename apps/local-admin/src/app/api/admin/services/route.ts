import { NextRequest, NextResponse } from 'next/server';
import { requireAuth, triggerRevalidation } from '@/lib/auth';
import { connectToDatabase, ServiceModel } from '@digitek/database';
import { serviceSchema } from '@digitek/shared';

export async function GET() {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await connectToDatabase();
  const services = await ServiceModel.find()
    .populate('categoryId')
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();

  return NextResponse.json(services);
}

export async function POST(req: NextRequest) {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = serviceSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const service = await ServiceModel.create(parsed.data);

    // Instant public cache revalidation
    await triggerRevalidation(['services'], ['/', '/services', `/services/${service.slug}`]);

    return NextResponse.json({ success: true, service }, { status: 201 });
  } catch (error: unknown) {
    console.error('Create service error:', error);
    return NextResponse.json(
      { error: 'Failed to create service' },
      { status: 500 }
    );
  }
}
