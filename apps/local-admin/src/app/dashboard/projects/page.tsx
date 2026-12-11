'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Check, X, Star, MapPin, Pencil, Trash2, Loader2, ExternalLink } from 'lucide-react';
import { adminApiUrl, publicSiteUrl } from '@/lib/utils';

interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  clientLocation: string;
  categoryId: { _id: string; name: string } | string;
  featuredImage?: { url: string; altText?: string };
  isFeatured: boolean;
  isPublished: boolean;
}

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  async function loadProjects() {
    try {
      setLoading(true);
      const res = await fetch(adminApiUrl('/api/admin/projects'));
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load projects');
      setProjects(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error loading projects');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`Are you sure you want to delete project "${title}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingId(id);
    setError('');

    try {
      const res = await fetch(adminApiUrl(`/api/admin/projects/${id}`), {
        method: 'DELETE',
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete project');
      }

      setSuccessMsg(`Project "${title}" deleted successfully.`);
      setTimeout(() => setSuccessMsg(''), 4000);
      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error deleting project');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
            Case Studies & Deployments
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Manage portfolio projects, industrial CCTV installations, and corporate IT setups.
          </p>
        </div>

        <Link
          href="/dashboard/projects/new"
          className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-2xs transition-colors shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Project</span>
        </Link>
      </div>

      {/* Notifications */}
      {successMsg && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span className="font-medium">{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg('')} className="text-emerald-600 hover:text-emerald-800">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {error && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center justify-between animate-in fade-in">
          <span>{error}</span>
          <button onClick={() => setError('')} className="text-rose-600 hover:text-rose-800">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white border border-zinc-200/80 rounded-xl overflow-hidden shadow-2xs">
        {loading ? (
          <div className="p-12 text-center text-xs text-zinc-500 flex flex-col items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-zinc-400" />
            <span>Loading projects...</span>
          </div>
        ) : projects.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-600">
              <thead className="bg-zinc-50/80 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold border-b border-zinc-200/80">
                <tr>
                  <th className="px-5 py-3">Project</th>
                  <th className="px-5 py-3">Location</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Featured</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/70">
                {projects.map((project) => {
                  const categoryName =
                    typeof project.categoryId === 'object' && project.categoryId
                      ? project.categoryId.name
                      : 'Unassigned';

                  return (
                    <tr key={project._id} className="hover:bg-zinc-50/70 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="relative w-11 h-9 rounded-lg overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200/70">
                            {project.featuredImage?.url ? (
                              <Image
                                src={project.featuredImage.url}
                                alt={project.title}
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            ) : null}
                          </div>
                          <div>
                            <span className="font-semibold text-zinc-900 block">
                              {project.title}
                            </span>
                            <span className="text-[11px] text-zinc-400 font-mono">
                              /{project.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-zinc-600">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-zinc-400" />
                          <span>{project.clientLocation}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-medium text-zinc-600">
                        {categoryName}
                      </td>
                      <td className="px-5 py-3.5">
                        {project.isFeatured ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/80">
                            <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                            Featured
                          </span>
                        ) : (
                          <span className="text-zinc-400 text-xs">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        {project.isPublished ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/80">
                            <Check className="w-2.5 h-2.5" />
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200/80">
                            <X className="w-2.5 h-2.5" />
                            Draft
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/dashboard/projects/${project._id}`}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-700 hover:text-zinc-950 bg-white hover:bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded-md transition-colors shadow-2xs"
                          >
                            <Pencil className="w-3 h-3 text-zinc-500" />
                            <span>Edit</span>
                          </Link>

                          <a
                            href={publicSiteUrl(`/projects/${project.slug}`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-800 bg-white hover:bg-zinc-100 border border-zinc-200 px-2 py-1 rounded-md transition-colors shadow-2xs"
                            title="Preview on public site"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>

                          <button
                            onClick={() => handleDelete(project._id, project.title)}
                            disabled={deletingId === project._id}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-600 hover:text-rose-700 bg-white hover:bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-md transition-colors cursor-pointer shadow-2xs disabled:opacity-50"
                            title="Delete project"
                          >
                            {deletingId === project._id ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <Trash2 className="w-3 h-3 text-rose-500" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center text-xs text-zinc-500">
            No projects listed yet. Click &quot;Add New Project&quot; to create one.
          </div>
        )}
      </div>
    </div>
  );
}
