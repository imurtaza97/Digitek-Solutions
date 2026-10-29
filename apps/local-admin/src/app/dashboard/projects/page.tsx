import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Check, X, Star, MapPin } from 'lucide-react';
import { connectToDatabase, ProjectModel } from '@digitek/database';

export const dynamic = 'force-dynamic';

export default async function ProjectsAdminPage() {
  await connectToDatabase();
  const projects = await ProjectModel.find()
    .populate('categoryId')
    .sort({ createdAt: -1 })
    .lean();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-zinc-950">
            Case Studies & Deployments
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Manage portfolio projects, industrial CCTV installations, and corporate IT setups
          </p>
        </div>

        <Link
          href="/dashboard/projects/new"
          className="inline-flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </Link>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-600">
            <thead className="bg-zinc-50 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold border-b border-zinc-200">
              <tr>
                <th className="px-5 py-3.5">Project</th>
                <th className="px-5 py-3.5">Location</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Featured</th>
                <th className="px-5 py-3.5">Published</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {projects.map((project) => {
                const categoryName =
                  (project.categoryId as unknown as { name?: string })?.name ||
                  'Unassigned';

                return (
                  <tr key={project._id.toString()} className="hover:bg-zinc-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-10 rounded-lg overflow-hidden bg-zinc-100 shrink-0">
                          {project.featuredImage?.url && (
                            <Image
                              src={project.featuredImage.url}
                              alt={project.title}
                              fill
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <span className="font-semibold text-zinc-950 block">
                            {project.title}
                          </span>
                          <span className="text-xs text-zinc-400 font-mono">
                            /{project.slug}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-zinc-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{project.clientLocation}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-zinc-600">
                      {categoryName}
                    </td>
                    <td className="px-5 py-4">
                      {project.isFeatured ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          <Star className="w-3 h-3 fill-amber-400" />
                          Featured
                        </span>
                      ) : (
                        <span className="text-zinc-400 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      {project.isPublished ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          <Check className="w-3 h-3" />
                          Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded">
                          <X className="w-3 h-3" />
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <a
                        href={`http://localhost:3000/projects/${project.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 underline"
                      >
                        Preview
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
