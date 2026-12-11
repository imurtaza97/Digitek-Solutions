import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { connectToDatabase, EnquiryModel } from '@digitek/database';
import { enquirySubmissionSchema } from '@digitek/shared';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Check honeypot field
    if (body._gotcha) {
      return NextResponse.json({ success: true, message: 'Received' });
    }

    // Validate payload
    const parsed = enquirySubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { customerName, contactPhone, contactEmail, subjectCategory, referenceItem, message } =
      parsed.data;

    // Generate IP hash for spam tracking
    const clientIp =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      '127.0.0.1';
    const ipHash = crypto.createHash('sha256').update(clientIp).digest('hex');

    await connectToDatabase();

    // Anti-Spam Rate Limiting: max 5 enquiries per IP per 15 minutes
    const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000);
    const recentSubmissions = await EnquiryModel.countDocuments({
      ipHash,
      createdAt: { $gte: fifteenMinutesAgo },
    });

    if (recentSubmissions >= 5) {
      return NextResponse.json(
        {
          error:
            'Too many submissions received. Please wait a few minutes before trying again or reach out on WhatsApp.',
        },
        { status: 429 }
      );
    }

    const enquiry = await EnquiryModel.create({
      customerName,
      contactPhone,
      contactEmail,
      subjectCategory,
      referenceItem,
      message,
      ipHash,
      status: 'NEW',
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Enquiry submitted successfully',
        enquiryId: enquiry._id,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('Enquiry submission error:', error);
    return NextResponse.json(
      {
        error: 'Failed to process enquiry. Please try again or reach out on WhatsApp.',
      },
      { status: 500 }
    );
  }
}
