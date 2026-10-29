import { NextRequest, NextResponse } from 'next/server';
import { requireAuth, triggerRevalidation } from '@/lib/auth';
import { connectToDatabase, ProductModel } from '@digitek/database';
import { productSchema } from '@digitek/shared';

export async function GET() {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await connectToDatabase();
  const products = await ProductModel.find()
    .populate('categoryId')
    .sort({ createdAt: -1 })
    .lean();

  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = productSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const product = await ProductModel.create(parsed.data);

    await triggerRevalidation(['products'], ['/', '/products', `/products/${product.slug}`]);

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (error) {
    console.error('Create product error:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
