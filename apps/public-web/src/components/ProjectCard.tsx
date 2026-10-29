import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowRight } from 'lucide-react';
import { IProject } from '@digitek/shared';

export function ProjectCard({ project }: { project: IProject }) {
  const categoryName =
    typeof project.categoryId === 'object' && project.categoryId
      ? project.categoryId.name
      : 'Deployment';

  return (
    <div className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-zinc-400 hover:shadow-md transition-all duration-200">
      {/* Featured Image */}
      <div className="relative aspect-[16/10] w-full bg-zinc-100 overflow-hidden">
        <Image
          src={project.featuredImage.url}
          alt={project.featuredImage.altText || project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-xs text-white text-[11px] font-medium tracking-wide uppercase px-2.5 py-1 rounded-md">
          {categoryName}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 mb-2">
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            <span>{project.clientLocation}</span>
          </div>
          <h3 className="font-semibold text-zinc-950 text-lg group-hover:text-zinc-700 transition-colors line-clamp-1">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="text-zinc-600 text-sm mt-2 line-clamp-2 leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Tech tags */}
          {project.technologiesUsed && project.technologiesUsed.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {project.technologiesUsed.map((tech) => (
                <span
                  key={tech}
                  className="bg-zinc-100 text-zinc-700 text-[11px] font-medium px-2 py-0.5 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Link */}
        <div className="mt-5 pt-3 border-t border-zinc-100 flex items-center justify-between">
          <span className="text-xs text-zinc-400 font-medium">Case Study</span>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:text-zinc-600 transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
