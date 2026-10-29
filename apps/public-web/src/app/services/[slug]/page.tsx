import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { ChevronRight, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { getServiceBySlug } from '@/lib/data';
import { EnquiryForm } from '@/components/EnquiryForm';
import { generateWhatsAppLink } from '@digitek/shared';

export const revalidate = 60;

interface ServiceDetailProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: `${service.title} | Digitek Solutions Viramgam`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const categoryName =
    typeof service.categoryId === 'object' && service.categoryId
      ? service.categoryId.name
      : 'Service';

  const whatsappUrl = generateWhatsAppLink(
    '919825012345',
    `Hello Digitek Solutions, I would like to enquire about: "${service.title}".`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
        <Link href="/" className="hover:text-zinc-950 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
        <Link href="/services" className="hover:text-zinc-950 transition-colors">
          Services
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
        <span className="text-zinc-950 font-medium truncate">{service.title}</span>
      </nav>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left 2 Cols: Service Content */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <span className="inline-block bg-zinc-100 text-zinc-800 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-md mb-3">
              {categoryName}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight">
              {service.title}
            </h1>
            <p className="text-base text-zinc-600 mt-3 leading-relaxed">
              {service.shortDescription}
            </p>
          </div>

          {/* Cover Image Frame */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200">
            <Image
              src={service.coverImage.url}
              alt={service.coverImage.altText || service.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </div>

          {/* Detailed Content */}
          <div className="prose prose-zinc max-w-none">
            <div className="whitespace-pre-line text-zinc-700 leading-relaxed text-base space-y-4">
              {service.detailedDescription}
            </div>
          </div>

          {/* Highlights Box */}
          <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
            <h3 className="font-bold text-zinc-950 text-base">
              Why Choose Digitek Solutions for this Service?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-zinc-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>On-site service in Viramgam</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Genuine parts & warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Experienced certified technicians</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Post-installation support & AMC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Quick Actions & Enquiry Form */}
        <div className="space-y-6">
          {/* Quick Contact Card */}
          <div className="bg-zinc-950 text-white p-6 rounded-2xl space-y-4">
            <h3 className="text-lg font-bold">Need Immediate Help?</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Contact our Viramgam support team directly via WhatsApp or phone call for rapid quote and service booking.
            </p>

            <div className="space-y-2.5 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-sm font-medium py-3 rounded-xl transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                <span>Enquire via WhatsApp</span>
              </a>

              <a
                href="tel:+919825012345"
                className="w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium py-3 rounded-xl transition-all border border-zinc-700"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call +91 98250 12345</span>
              </a>
            </div>
          </div>

          {/* Form */}
          <div>
            <h4 className="text-sm font-bold text-zinc-900 mb-2">
              Send Online Service Enquiry
            </h4>
            <EnquiryForm
              initialSubject="SERVICE_ENQUIRY"
              referenceItem={{
                itemType: 'SERVICE',
                itemName: service.title,
                itemSkuOrSlug: service.slug,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
