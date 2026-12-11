'use client';

import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Save, Trash2, Eye } from 'lucide-react';
import { adminApiUrl, publicSiteUrl } from '@/lib/utils';

interface CategoryOption {
  _id: string;
  name: string;
  pillar: string;
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditServicePage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);

  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    categoryId: '',
    shortDescription: '',
    detailedDescription: '',
    coverImage: {
      url: '',
      fileId: 'service_img_default',
      altText: '',
    },
    displayOrder: 0,
    isFeatured: false,
    isPublished: true,
  });

  useEffect(() => {
    async function init() {
      try {
        setLoading(true);
        const [catRes, serviceRes] = await Promise.all([
          fetch(adminApiUrl('/api/admin/categories')),
          fetch(adminApiUrl(`/api/admin/services/${id}`)),
        ]);

        const catData = await catRes.json();
        const serviceData = await serviceRes.json();

        if (!serviceRes.ok) {
          throw new Error(serviceData.error || 'Failed to load service');
        }

        const serviceCats = (catData || []).filter(
          (c: { type: string }) => c.type === 'SERVICE'
        );
        setCategories(serviceCats);

        const categoryId =
          typeof serviceData.categoryId === 'object' && serviceData.categoryId
            ? serviceData.categoryId._id
            : serviceData.categoryId || '';

        setFormData({
          title: serviceData.title || '',
          slug: serviceData.slug || '',
          categoryId,
          shortDescription: serviceData.shortDescription || '',
          detailedDescription: serviceData.detailedDescription || '',
          coverImage: serviceData.coverImage || {
            url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80',
            fileId: 'service_img_default',
            altText: serviceData.title || '',
          },
          displayOrder: serviceData.displayOrder || 0,
          isFeatured: serviceData.isFeatured || false,
          isPublished: serviceData.isPublished ?? true,
        });
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Error loading service');
      } finally {
        setLoading(false);
      }
    }

    init();
  }, [id]);

  function handleTitleChange(val: string) {
    setFormData((prev) => ({
      ...prev,
      title: val,
      coverImage: { ...prev.coverImage, altText: val },
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch(adminApiUrl(`/api/admin/services/${id}`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update service');
      }

      router.push('/dashboard/services');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error updating service');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm('Are you sure you want to delete this service? This action cannot be undone.')) {
      return;
    }

    setDeleting(true);
    try {
      const res = await fetch(adminApiUrl(`/api/admin/services/${id}`), {
        method: 'DELETE',
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete service');
      }

      router.push('/dashboard/services');
      router.refresh();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Error deleting service');
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="p-16 text-center text-xs text-zinc-500 flex flex-col items-center gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-zinc-400" />
        <span>Loading service details...</span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200/80">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/services"
            className="p-2 rounded-lg bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-950 transition-colors shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-zinc-900">Edit Service</h1>
            <p className="text-xs text-zinc-500">Update service offering, media, and publishing status</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {formData.slug && (
            <a
              href={publicSiteUrl(`/services/${formData.slug}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-semibold px-3 py-2 rounded-lg shadow-2xs transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-zinc-500" />
              <span>Preview</span>
            </a>
          )}

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold px-3 py-2 rounded-lg shadow-2xs transition-colors disabled:opacity-50 cursor-pointer"
          >
            {deleting ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
            )}
            <span>Delete</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl">
          {error}
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-2xs space-y-5">
          <h2 className="text-sm font-bold text-zinc-900 border-b border-zinc-100 pb-3">
            Service Identification
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Service Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. CCTV Security Surveillance Setup"
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-1 focus:ring-zinc-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''),
                  }))
                }
                placeholder="cctv-surveillance-setup"
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 font-mono focus:outline-none focus:ring-1 focus:ring-zinc-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Category *
              </label>
              <select
                required
                value={formData.categoryId}
                onChange={(e) => setFormData((prev) => ({ ...prev, categoryId: e.target.value }))}
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-1 focus:ring-zinc-950"
              >
                <option value="">Select a Category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} ({c.pillar.replace('_', ' ')})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                value={formData.displayOrder}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, displayOrder: parseInt(e.target.value) || 0 }))
                }
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 font-mono focus:outline-none focus:ring-1 focus:ring-zinc-950"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Cover Image URL *
            </label>
            <input
              type="url"
              required
              value={formData.coverImage.url}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  coverImage: { ...prev.coverImage, url: e.target.value },
                }))
              }
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-1 focus:ring-zinc-950"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Short Description (Card Teaser) *
            </label>
            <textarea
              required
              rows={2}
              maxLength={250}
              value={formData.shortDescription}
              onChange={(e) => setFormData((prev) => ({ ...prev, shortDescription: e.target.value }))}
              placeholder="Concise overview shown in cards and teasers (10 to 250 characters)..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-1 focus:ring-zinc-950"
            />
            <span className="text-[10px] text-zinc-400 block text-right">
              {formData.shortDescription.length} / 250
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Detailed Description (Full Service Breakdown) *
            </label>
            <textarea
              required
              rows={6}
              value={formData.detailedDescription}
              onChange={(e) => setFormData((prev) => ({ ...prev, detailedDescription: e.target.value }))}
              placeholder="Full details of service scope, engineering specifications, deliverables, and service levels..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-1 focus:ring-zinc-950"
            />
          </div>

          <div className="pt-2 border-t border-zinc-100 flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => setFormData((prev) => ({ ...prev, isFeatured: e.target.checked }))}
                className="w-4 h-4 rounded text-zinc-900 focus:ring-zinc-950"
              />
              <span className="text-xs font-medium text-zinc-800">Featured on Homepage</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isPublished}
                onChange={(e) => setFormData((prev) => ({ ...prev, isPublished: e.target.checked }))}
                className="w-4 h-4 rounded text-zinc-900 focus:ring-zinc-950"
              />
              <span className="text-xs font-medium text-zinc-800">Published (Visible Publicly)</span>
            </label>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            href="/dashboard/services"
            className="px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 rounded-lg transition-colors"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-2xs transition-colors cursor-pointer"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
}

