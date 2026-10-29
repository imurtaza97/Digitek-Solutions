import { NextRequest, NextResponse } from 'next/server';
import { requireAuth, triggerRevalidation } from '@/lib/auth';
import { connectToDatabase, ProjectModel } from '@digitek/database';
import { projectSchema } from '@digitek/shared';

export async function GET() {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await connectToDatabase();
  const projects = await ProjectModel.find()
    .populate('categoryId')
    .sort({ createdAt: -1 })
    .lean();

  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = projectSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const project = await ProjectModel.create(parsed.data);

    await triggerRevalidation(['projects'], ['/', '/projects', `/projects/${project.slug}`]);

    return NextResponse.json({ success: true, project }, { status: 201 });
  } catch (error) {
    console.error('Create project error:', error);
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}
