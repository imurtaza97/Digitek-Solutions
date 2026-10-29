import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import {
  connectToDatabase,
  CategoryModel,
  ServiceModel,
  ProductModel,
  ProjectModel,
  BusinessSettingsModel,
  EnquiryModel,
} from '@digitek/database';

export async function GET() {
  const session = await requireAuth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectToDatabase();

    const [
      categories,
      services,
      products,
      projects,
      businessSettings,
      enquiries,
    ] = await Promise.all([
      CategoryModel.find().lean(),
      ServiceModel.find().lean(),
      ProductModel.find().lean(),
      ProjectModel.find().lean(),
      BusinessSettingsModel.find().lean(),
      EnquiryModel.find().lean(),
    ]);

    const backupData = {
      meta: {
        exportedAt: new Date().toISOString(),
        exportedBy: session.username,
        system: 'Digitek Solutions Local Admin',
        version: '1.0',
      },
      collections: {
        categories,
        services,
        products,
        projects,
        businessSettings,
        enquiries,
      },
    };

    const filename = `digitek_backup_${new Date().toISOString().slice(0, 10)}.json`;

    return new NextResponse(JSON.stringify(backupData, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error('Backup error:', error);
    return NextResponse.json(
      { error: 'Failed to create backup archive' },
      { status: 500 }
    );
  }
}
