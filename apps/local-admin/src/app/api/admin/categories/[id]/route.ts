import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { requireAuth, triggerRevalidation } from '@/lib/auth';
import {
  connectToDatabase,
  CategoryModel,
  ServiceModel,
  ProductModel,
  ProjectModel,
} from '@digitek/database';
import { categorySchema } from '@digitek/shared';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: 'Invalid category ID format' }, { status: 400 });
    }

    await connectToDatabase();
    const category = await CategoryModel.findById(id).lean();

    if (!category) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    return NextResponse.json(category);
  } catch (error) {
    console.error('Fetch category error:', error);
    return NextResponse.json({ error: 'Failed to fetch category' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: RouteParams) {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: 'Invalid category ID format' }, { status: 400 });
    }

    const body = await req.json();
    const parsed = categorySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const category = await CategoryModel.findByIdAndUpdate(id, parsed.data, {
      new: true,
    });

    if (!category) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    await triggerRevalidation(
      ['categories'],
      ['/', '/services', '/products', '/projects']
    );

    return NextResponse.json({ success: true, category });
  } catch (error) {
    console.error('Update category error:', error);
    return NextResponse.json(
      { error: 'Failed to update category' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: 'Invalid category ID format' }, { status: 400 });
    }

    await connectToDatabase();

    // Check if category is in use
    const [serviceCount, productCount, projectCount] = await Promise.all([
      ServiceModel.countDocuments({ categoryId: id }),
      ProductModel.countDocuments({ categoryId: id }),
      ProjectModel.countDocuments({ categoryId: id }),
    ]);

    const totalInUse = serviceCount + productCount + projectCount;
    if (totalInUse > 0) {
      return NextResponse.json(
        {
          error: `Cannot delete category: it is currently used by ${serviceCount} service(s), ${productCount} product(s), and ${projectCount} project(s). Reassign them first.`,
        },
        { status: 409 }
      );
    }

    const category = await CategoryModel.findByIdAndDelete(id);

    if (!category) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    await triggerRevalidation(
      ['categories'],
      ['/', '/services', '/products', '/projects']
    );

    return NextResponse.json({ success: true, message: 'Category deleted' });
  } catch (error) {
    console.error('Delete category error:', error);
    return NextResponse.json(
      { error: 'Failed to delete category' },
      { status: 500 }
    );
  }
}

