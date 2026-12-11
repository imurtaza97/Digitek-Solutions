import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { getAllProjects } from '@/lib/data';
import { ProjectCard } from '@/components/ProjectCard';
import { BUSINESS_PILLARS } from '@digitek/shared';

export const metadata: Metadata = {
  title: 'Completed IT & CCTV Projects | Digitek Solutions Portfolio',
  description:
    'Explore real-world industrial CCTV surveillance deployments, corporate workstation setups, and networking projects executed by Digitek Solutions.',
};

export const revalidate = 60;

interface ProjectsPageProps {
  searchParams: Promise<{
    pillar?: string;
  }>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const { pillar } = await searchParams;
  const projects = await getAllProjects(pillar);

  const pillarsList = [
    { id: 'ALL', label: 'All Projects', href: '/projects' },
    ...Object.values(BUSINESS_PILLARS).map((p) => ({
      id: p.id,
      label: p.title,
      href: `/projects?pillar=${p.id}`,
    })),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header with Contact Us Button */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
            Field Portfolio
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Completed Deployments & Case Studies
          </h1>
          <p className="text-zinc-600 text-base mt-2">
            From industrial 4K CCTV surveillance networks to complete office workstation and server infrastructure deployments.
          </p>
        </div>
        <div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-semibold tracking-tight transition-all shadow-sm shrink-0 active:scale-95 group"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Pillar Filter Pills - identical to Services */}
      <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-zinc-200">
        {pillarsList.map((item) => {
          const isActive =
            item.id === 'ALL'
              ? !pillar
              : pillar === item.id;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                isActive
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Projects Grid */}
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-zinc-50 rounded-2xl border border-zinc-200">
          <p className="text-zinc-500 text-base">
            No projects found under this category at the moment.
          </p>
          <Link
            href="/projects"
            className="inline-block mt-3 text-sm font-semibold text-zinc-900 underline"
          >
            View all projects
          </Link>
        </div>
      )}

      {/* Bottom CTA Banner */}
      <div className="mt-16 bg-zinc-950 text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            Planning a similar IT infrastructure or CCTV deployment?
          </h2>
          <p className="text-zinc-400 text-sm mt-1 max-w-xl">
            Get in touch with our team for free site surveys, technical blueprints, and transparent commercial estimates.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-zinc-950 hover:bg-zinc-100 text-sm font-semibold tracking-tight transition-all shadow-md shrink-0 active:scale-95 group"
        >
          <span>Schedule Site Survey</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
