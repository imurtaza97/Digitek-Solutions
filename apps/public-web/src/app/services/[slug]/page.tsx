import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import {
  ChevronRight,
  Phone,
  CheckCircle2,
  ShieldCheck,
  Wrench,
  Clock,
  RotateCcw,
  Mail,
} from 'lucide-react';
import { getServiceBySlug } from '@/lib/data';
import { EnquiryForm } from '@/components/EnquiryForm';
import { FormattedContent } from '@/components/FormattedContent';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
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
    title: `${service.title} | Digitek Solutions`,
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
    '917984348018',
    `Hello Digitek Solutions, I would like to enquire about: "${service.title}".`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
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

      {/* Main Grid: 7 cols Content | 5 cols Sticky Action Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Service Details & Presentation */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8">
          <div>
            <span className="inline-block bg-zinc-100 text-zinc-800 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md mb-3">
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
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/80 shadow-xs">
            <Image
              src={service.coverImage.url}
              alt={service.coverImage.altText || service.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover"
            />
          </div>

          {/* Clean Formatted Detailed Content */}
          <div className="pt-2">
            <FormattedContent content={service.detailedDescription} />
          </div>

          {/* Service Guarantee & Value Props */}
          <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-4">
            <h3 className="font-bold text-zinc-950 text-base">
              Why Choose Digitek Solutions for this Service?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-zinc-700">
              <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-zinc-200/70 shadow-2xs">
                <Wrench className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-zinc-900 block text-xs">On-Site & Workshop Support</span>
                  <span className="text-[11px] text-zinc-500">Pick-up and rapid turnaround available</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-zinc-200/70 shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-zinc-900 block text-xs">100% Genuine Components</span>
                  <span className="text-[11px] text-zinc-500">Direct distributor sourcing & warranty</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-zinc-200/70 shadow-2xs">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-zinc-900 block text-xs">Fast Diagnostics</span>
                  <span className="text-[11px] text-zinc-500">Transparent quotes before starting work</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-zinc-200/70 shadow-2xs">
                <RotateCcw className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-zinc-900 block text-xs">Post-Service Warranty & AMC</span>
                  <span className="text-[11px] text-zinc-500">Ongoing maintenance and technical support</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Unified Sticky Booking & Consultation Card */}
        <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60 inline-block mb-1.5">
                Fast Service Booking
              </span>
              <h2 className="text-lg font-bold text-zinc-950">
                Service Consultation & Quote
              </h2>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                Connect directly with our technical team for instant estimates and on-site booking.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-1 gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold py-3 px-4 rounded-xl shadow-xs transition-all active:scale-[0.99]"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>Instant WhatsApp Quote</span>
              </a>

              <a
                href="tel:+917984348018"
                className="w-full flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold py-3 px-4 rounded-xl transition-all active:scale-[0.99]"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call +91 79843 48018</span>
              </a>

              <Link
                href="/contact"
                className="w-full flex items-center justify-center gap-2 bg-zinc-50 hover:bg-zinc-100 text-zinc-900 text-xs sm:text-sm font-semibold tracking-tight py-3 px-5 rounded-xl transition-all active:scale-[0.99] border border-zinc-200 group"
              >
                <Mail className="w-4 h-4 text-zinc-600 group-hover:text-zinc-950 transition-colors" />
                <span>Visit Store & Support Desk</span>
              </Link>
            </div>

            {/* Subtle Divider */}
            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-200" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-wider text-zinc-400">
                <span className="bg-white px-2 font-semibold">Or Send an Online Enquiry</span>
              </div>
            </div>

            {/* Compact, Perfectly Proportioned Form */}
            <EnquiryForm
              compact
              hideCardWrapper
              initialSubject="SERVICE_ENQUIRY"
              referenceItem={{
                itemType: 'SERVICE',
                itemName: service.title,
                itemSkuOrSlug: service.slug,
              }}
            />
          </div>

          {/* Quick Location & Hours Footnote */}
          <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200/70 text-xs text-zinc-600 flex items-center justify-between">
            <span className="font-medium">📍 Viramgam, Gujarat</span>
            <span className="text-zinc-500">Mon - Sat: 9 AM - 8 PM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
