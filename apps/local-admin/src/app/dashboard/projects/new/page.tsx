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

export default function NewProjectPage() {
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
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80',
      fileId: 'proj_default',
      altText: '',
    },
    technologiesInput: '4K IP Cameras, Cat6 Shielded, NVR 16-CH',
    clientLocation: 'Viramgam, Gujarat',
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
      featuredImage: { ...prev.featuredImage, altText: val },
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const technologiesUsed = formData.technologiesInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const payload = {
        title: formData.title,
        slug: formData.slug,
        categoryId: formData.categoryId,
        shortDescription: formData.shortDescription,
        detailedDescription: formData.detailedDescription,
        featuredImage: formData.featuredImage,
        technologiesUsed,
        clientLocation: formData.clientLocation,
        isFeatured: formData.isFeatured,
        isPublished: formData.isPublished,
      };

      const res = await fetch(adminApiUrl('/api/admin/projects'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create project');
      }

      router.push('/dashboard/projects');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error creating project');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/projects"
          className="p-2 rounded-lg bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-zinc-950">Add New Project</h1>
          <p className="text-xs text-zinc-500">
            Publish a deployment case study to demonstrate technical competence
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
                Project Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. 16-Camera CCTV Setup for Manufacturing Plant"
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
                placeholder="16-camera-cctv-setup-manufacturing-plant"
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
                      {cat.name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Client Location
              </label>
              <input
                type="text"
                value={formData.clientLocation}
                onChange={(e) =>
                  setFormData({ ...formData, clientLocation: e.target.value })
                }
                placeholder="Viramgam, Gujarat"
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Technologies & Equipment Used (Comma separated)
            </label>
            <input
              type="text"
              value={formData.technologiesInput}
              onChange={(e) =>
                setFormData({ ...formData, technologiesInput: e.target.value })
              }
              placeholder="e.g. 4K IP Cameras, Cat6 Outdoor, NVR 16-CH, Synology NAS"
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
            />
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
              placeholder="Brief summary of the client deployment..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Detailed Case Study & Scope{' '}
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
              placeholder="Full case study narrative, technical challenge, solution provided, and client feedback..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950 resize-y"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Featured Image URL <span className="text-rose-500">*</span>
            </label>
            <input
              type="url"
              required
              value={formData.featuredImage.url}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  featuredImage: { ...formData.featuredImage, url: e.target.value },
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
              href="/dashboard/projects"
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
                  <span>Create Project</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
