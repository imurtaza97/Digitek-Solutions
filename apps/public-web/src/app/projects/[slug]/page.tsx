import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import {
  ChevronRight,
  MapPin,
  Calendar,
  Phone,
  Layers,
  Mail,
} from 'lucide-react';
import { getProjectBySlug } from '@/lib/data';
import { EnquiryForm } from '@/components/EnquiryForm';
import { FormattedContent } from '@/components/FormattedContent';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { generateWhatsAppLink } from '@digitek/shared';

export const revalidate = 60;

interface ProjectDetailProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.title} | Digitek Solutions Case Study`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const categoryName =
    typeof project.categoryId === 'object' && project.categoryId
      ? project.categoryId.name
      : 'Deployment';

  const formattedDate = project.completionDate
    ? new Date(project.completionDate).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
      })
    : null;

  const whatsappUrl = generateWhatsAppLink(
    '917984348018',
    `Hello Digitek Solutions, I saw your project: "${project.title}" and would like to enquire about a similar setup for my business.`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
        <Link href="/" className="hover:text-zinc-950 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
        <Link href="/projects" className="hover:text-zinc-950 transition-colors">
          Projects
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
        <span className="text-zinc-950 font-medium truncate">{project.title}</span>
      </nav>

      {/* Main Grid: 7-8 cols Content | 4-5 cols Sticky Action Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Project Presentation */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-block bg-zinc-100 text-zinc-800 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                {categoryName}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                <span>{project.clientLocation}</span>
              </div>
              {formattedDate && (
                <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Completed: {formattedDate}</span>
                </div>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight">
              {project.title}
            </h1>
            <p className="text-base text-zinc-600 mt-3 leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Featured Image Frame */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/80 shadow-xs">
            <Image
              src={project.featuredImage.url}
              alt={project.featuredImage.altText || project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover"
            />
          </div>

          {/* Technologies Deployed */}
          {project.technologiesUsed && project.technologiesUsed.length > 0 && (
            <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-700">
                <Layers className="w-4 h-4 text-emerald-600" />
                <span>Hardware & Software Stack Deployed</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologiesUsed.map((tech) => (
                  <span
                    key={tech}
                    className="bg-white text-zinc-800 text-xs font-semibold px-3 py-1.5 rounded-lg border border-zinc-200/90 shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Clean Formatted Detailed Description */}
          <div className="pt-2">
            <FormattedContent content={project.detailedDescription} />
          </div>
        </div>

        {/* Right Column: Unified Sticky Consultation Card */}
        <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60 inline-block mb-1.5">
                Turnkey Deployment
              </span>
              <h2 className="text-lg font-bold text-zinc-950">
                Need a Similar Deployment?
              </h2>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                Whether you need CCTV surveillance, workstation setups, or software, we provide turnkey execution.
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
                <span>Discuss on WhatsApp</span>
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
                <span className="bg-white px-2 font-semibold">Or Request Consultation</span>
              </div>
            </div>

            {/* Compact, Perfectly Proportioned Form */}
            <EnquiryForm
              compact
              hideCardWrapper
              initialSubject="SERVICE_ENQUIRY"
              referenceItem={{
                itemType: 'SERVICE',
                itemName: project.title,
                itemSkuOrSlug: project.slug,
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
