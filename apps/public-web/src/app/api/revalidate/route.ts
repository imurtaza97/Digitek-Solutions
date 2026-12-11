import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    const secret = process.env.REVALIDATION_SECRET_TOKEN;

    if (!secret) {
      return NextResponse.json(
        { error: 'Revalidation token is not configured on the server' },
        { status: 500 }
      );
    }

    if (!authHeader || authHeader !== `Bearer ${secret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const { tags, paths } = body;

    if (Array.isArray(tags)) {
      for (const tag of tags) {
        revalidateTag(tag);
      }
    }

    if (Array.isArray(paths)) {
      for (const p of paths) {
        revalidatePath(p);
      }
    } else {
      // Revalidate main public paths by default
      revalidatePath('/', 'page');
      revalidatePath('/services', 'page');
      revalidatePath('/products', 'page');
      revalidatePath('/projects', 'page');
    }

    return NextResponse.json({
      revalidated: true,
      timestamp: Date.now(),
      tags: tags || [],
      paths: paths || ['/', '/services', '/products', '/projects'],
    });
  } catch (error: unknown) {
    console.error('Revalidation error:', error);
    return NextResponse.json(
      { error: 'Revalidation failed' },
      { status: 500 }
    );
  }
}
