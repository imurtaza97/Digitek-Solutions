import React from 'react';
import { Metadata } from 'next';
import { getAllProjects } from '@/lib/data';
import { ProjectCard } from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Completed IT & CCTV Projects | Digitek Solutions Portfolio',
  description:
    'Explore real-world industrial CCTV surveillance deployments, corporate workstation setups, and networking projects executed by Digitek Solutions in Viramgam and Gujarat.',
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
          Field Portfolio
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
          Completed Deployments & Case Studies
        </h1>
        <p className="text-zinc-600 text-base mt-2">
          From industrial 4K CCTV surveillance networks to complete office workstation and server setups across Viramgam, GIDC, and surrounding Gujarat hubs.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>
    </div>
  );
}
