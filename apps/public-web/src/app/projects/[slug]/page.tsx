import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { ChevronRight, MapPin, Calendar, MessageCircle, Phone } from 'lucide-react';
import { getProjectBySlug } from '@/lib/data';
import { EnquiryForm } from '@/components/EnquiryForm';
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
    '919825012345',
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

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left 2 Cols: Case Study */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-block bg-zinc-100 text-zinc-800 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-md">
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

          {/* Featured Image */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200">
            <Image
              src={project.featuredImage.url}
              alt={project.featuredImage.altText || project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </div>

          {/* Technologies Used */}
          {project.technologiesUsed && project.technologiesUsed.length > 0 && (
            <div>
              <h3 className="text-sm uppercase font-bold tracking-wider text-zinc-500 mb-2.5">
                Technologies & Equipment Deployed
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologiesUsed.map((tech) => (
                  <span
                    key={tech}
                    className="bg-zinc-100 text-zinc-800 text-xs font-medium px-3 py-1 rounded-lg border border-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Description */}
          <div className="prose prose-zinc max-w-none">
            <div className="whitespace-pre-line text-zinc-700 leading-relaxed text-base space-y-4">
              {project.detailedDescription}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Enquiry Card */}
        <div className="space-y-6">
          <div className="bg-zinc-950 text-white p-6 rounded-2xl space-y-4">
            <h3 className="text-lg font-bold">Need a Similar Deployment?</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Whether you are securing an industrial warehouse, configuring office computers, or deploying structured networking, we provide full on-site consultation.
            </p>

            <div className="space-y-2.5 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-sm font-medium py-3 rounded-xl transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                <span>Discuss on WhatsApp</span>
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

          <div>
            <h4 className="text-sm font-bold text-zinc-900 mb-2">
              Request Project Consultation
            </h4>
            <EnquiryForm
              initialSubject="PROJECT_SIMILAR"
              referenceItem={{
                itemType: 'PROJECT',
                itemName: project.title,
                itemSkuOrSlug: project.slug,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
