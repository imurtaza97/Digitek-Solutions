'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Check, X, Star, Pencil, Trash2, Loader2, ExternalLink } from 'lucide-react';
import { adminApiUrl, publicSiteUrl } from '@/lib/utils';

interface ServiceItem {
  _id: string;
  title: string;
  slug: string;
  categoryId: { _id: string; name: string } | string;
  coverImage?: { url: string; altText?: string };
  displayOrder: number;
  isFeatured: boolean;
  isPublished: boolean;
}

export default function ServicesAdminPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  async function loadServices() {
    try {
      setLoading(true);
      const res = await fetch(adminApiUrl('/api/admin/services'));
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load services');
      setServices(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error loading services');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadServices();
  }, []);

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`Are you sure you want to delete service "${title}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingId(id);
    setError('');

    try {
      const res = await fetch(adminApiUrl(`/api/admin/services/${id}`), {
        method: 'DELETE',
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete service');
      }

      setSuccessMsg(`Service "${title}" deleted successfully.`);
      setTimeout(() => setSuccessMsg(''), 4000);
      setServices((prev) => prev.filter((s) => s._id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error deleting service');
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
            Services Management
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Create, update, and publish IT and CCTV services shown on the public website.
          </p>
        </div>

        <Link
          href="/dashboard/services/new"
          className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-2xs transition-colors shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Service</span>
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
            <span>Loading services...</span>
          </div>
        ) : services.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-600">
              <thead className="bg-zinc-50/80 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold border-b border-zinc-200/80">
                <tr>
                  <th className="px-5 py-3">Service</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Featured</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/70">
                {services.map((service) => {
                  const categoryName =
                    typeof service.categoryId === 'object' && service.categoryId
                      ? service.categoryId.name
                      : 'Unassigned';

                  return (
                    <tr key={service._id} className="hover:bg-zinc-50/70 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="relative w-11 h-9 rounded-lg overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200/70">
                            {service.coverImage?.url ? (
                              <Image
                                src={service.coverImage.url}
                                alt={service.title}
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            ) : null}
                          </div>
                          <div>
                            <span className="font-semibold text-zinc-900 block">
                              {service.title}
                            </span>
                            <span className="text-[11px] text-zinc-400 font-mono">
                              /{service.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-medium text-zinc-600">
                        {categoryName}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-zinc-400">
                        {service.displayOrder}
                      </td>
                      <td className="px-5 py-3.5">
                        {service.isFeatured ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/80">
                            <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                            Featured
                          </span>
                        ) : (
                          <span className="text-zinc-400 text-xs">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        {service.isPublished ? (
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
                            href={`/dashboard/services/${service._id}`}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-700 hover:text-zinc-950 bg-white hover:bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded-md transition-colors shadow-2xs"
                          >
                            <Pencil className="w-3 h-3 text-zinc-500" />
                            <span>Edit</span>
                          </Link>

                          <a
                            href={publicSiteUrl(`/services/${service.slug}`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-800 bg-white hover:bg-zinc-100 border border-zinc-200 px-2 py-1 rounded-md transition-colors shadow-2xs"
                            title="Preview on public site"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>

                          <button
                            onClick={() => handleDelete(service._id, service.title)}
                            disabled={deletingId === service._id}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-600 hover:text-rose-700 bg-white hover:bg-rose-50 border border-rose-200 px-2 py-1 rounded-md transition-colors cursor-pointer shadow-2xs disabled:opacity-50"
                            title="Delete service"
                          >
                            {deletingId === service._id ? (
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
            No services listed yet. Click &quot;Add New Service&quot; to create one.
          </div>
        )}
      </div>
    </div>
  );
}
