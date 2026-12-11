'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import { adminApiUrl } from '@/lib/utils';

interface CategoryOption {
  _id: string;
  name: string;
  pillar: string;
}

export default function NewServicePage() {
  const router = useRouter();
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    categoryId: '',
    shortDescription: '',
    detailedDescription: '',
    coverImage: {
      url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80',
      fileId: 'service_img_default',
      altText: '',
    },
    displayOrder: 0,
    isFeatured: false,
    isPublished: true,
  });

  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await fetch(adminApiUrl('/api/admin/categories'));
        const data = await res.json();
        const serviceCats = data.filter((c: { type: string }) => c.type === 'SERVICE');
        setCategories(serviceCats);
        if (serviceCats.length > 0) {
          setFormData((prev) => ({ ...prev, categoryId: serviceCats[0]._id }));
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingCategories(false);
      }
    }
    loadCategories();
  }, []);

  function handleTitleChange(val: string) {
    const generatedSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
    setFormData((prev) => ({
      ...prev,
      title: val,
      slug: generatedSlug,
      coverImage: { ...prev.coverImage, altText: val },
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch(adminApiUrl('/api/admin/services'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create service');
      }

      router.push('/dashboard/services');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error creating service');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/services"
          className="p-2 rounded-lg bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-zinc-950">Add New Service</h1>
          <p className="text-xs text-zinc-500">
            Create an IT or Security service listing and publish to the public website
          </p>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        {error && (
          <div className="mb-6 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Service Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. CCTV Camera Installation & Setup"
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                URL Slug <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) =>
                  setFormData({ ...formData, slug: e.target.value })
                }
                placeholder="cctv-camera-installation-setup"
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 font-mono focus:outline-none focus:ring-2 focus:ring-zinc-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Category <span className="text-rose-500">*</span>
              </label>
              {loadingCategories ? (
                <div className="h-10 bg-zinc-100 rounded-lg animate-pulse" />
              ) : (
                <select
                  value={formData.categoryId}
                  onChange={(e) =>
                    setFormData({ ...formData, categoryId: e.target.value })
                  }
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
                >
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name} ({cat.pillar.replace('_', ' ')})
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                value={formData.displayOrder}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    displayOrder: parseInt(e.target.value) || 0,
                  })
                }
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Short Description (Max 250 characters){' '}
              <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={250}
              value={formData.shortDescription}
              onChange={(e) =>
                setFormData({ ...formData, shortDescription: e.target.value })
              }
              placeholder="Brief summary displayed on service cards..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Detailed Description / Deliverables{' '}
              <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={6}
              value={formData.detailedDescription}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  detailedDescription: e.target.value,
                })
              }
              placeholder="Full service overview, deliverables, hardware specifications, and warranty info..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950 resize-y"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Cover Image URL <span className="text-rose-500">*</span>
            </label>
            <input
              type="url"
              required
              value={formData.coverImage.url}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  coverImage: { ...formData.coverImage, url: e.target.value },
                })
              }
              placeholder="https://images.unsplash.com/... or https://ik.imagekit.io/..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
            />
          </div>

          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) =>
                  setFormData({ ...formData, isFeatured: e.target.checked })
                }
                className="w-4 h-4 rounded text-zinc-950 focus:ring-zinc-950"
              />
              <span className="text-sm font-medium text-zinc-800">
                Feature on Homepage
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isPublished}
                onChange={(e) =>
                  setFormData({ ...formData, isPublished: e.target.checked })
                }
                className="w-4 h-4 rounded text-zinc-950 focus:ring-zinc-950"
              />
              <span className="text-sm font-medium text-zinc-800">
                Publish Immediately (Publicly Visible)
              </span>
            </label>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex justify-end gap-3">
            <Link
              href="/dashboard/services"
              className="px-4 py-2.5 rounded-lg border border-zinc-300 text-zinc-700 text-sm font-medium hover:bg-zinc-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-800 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 rounded-lg shadow-sm"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Create Service</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
