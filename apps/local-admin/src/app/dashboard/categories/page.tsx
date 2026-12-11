'use client';

import React, { useState, useEffect } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  X,
  Check,
  FolderTree,
  AlertCircle,
  Tag,
} from 'lucide-react';
import { adminApiUrl } from '@/lib/utils';

interface Category {
  _id: string;
  name: string;
  slug: string;
  type: 'SERVICE' | 'PROJECT' | 'PRODUCT';
  pillar: 'SOFTWARE_DIGITAL' | 'IT_INFRASTRUCTURE' | 'COMPUTER_SALES' | 'SECURITY_CCTV';
  description?: string;
  displayOrder: number;
  isPublished: boolean;
}

const PILLAR_OPTIONS = [
  { value: 'SOFTWARE_DIGITAL', label: 'Software & Digital' },
  { value: 'IT_INFRASTRUCTURE', label: 'IT Infrastructure & Networking' },
  { value: 'COMPUTER_SALES', label: 'Computer Sales & Hardware' },
  { value: 'SECURITY_CCTV', label: 'Security & CCTV Surveillance' },
] as const;

const TYPE_OPTIONS = [
  { value: 'SERVICE', label: 'Service & Project Category' },
  { value: 'PRODUCT', label: 'Hardware Product Category' },
] as const;

export default function CategoriesAdminPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form State
  const [formState, setFormState] = useState({
    name: '',
    slug: '',
    type: 'SERVICE' as Category['type'],
    pillar: 'SOFTWARE_DIGITAL' as Category['pillar'],
    description: '',
    displayOrder: 0,
    isPublished: true,
  });

  async function loadCategories() {
    try {
      setLoading(true);
      const res = await fetch(adminApiUrl('/api/admin/categories'));
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load categories');
      setCategories(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error loading categories');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  function handleOpenCreate() {
    setEditingCategory(null);
    setFormState({
      name: '',
      slug: '',
      type: 'SERVICE',
      pillar: 'SOFTWARE_DIGITAL',
      description: '',
      displayOrder: categories.length + 1,
      isPublished: true,
    });
    setError('');
    setIsModalOpen(true);
  }

  function handleOpenEdit(cat: Category) {
    setEditingCategory(cat);
    setFormState({
      name: cat.name,
      slug: cat.slug,
      type: cat.type,
      pillar: cat.pillar,
      description: cat.description || '',
      displayOrder: cat.displayOrder,
      isPublished: cat.isPublished ?? true,
    });
    setError('');
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setEditingCategory(null);
  }

  function handleNameChange(val: string) {
    const generatedSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');

    setFormState((prev) => ({
      ...prev,
      name: val,
      slug: editingCategory ? prev.slug : generatedSlug,
    }));
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const isEdit = Boolean(editingCategory);
      const url = isEdit
        ? adminApiUrl(`/api/admin/categories/${editingCategory!._id}`)
        : adminApiUrl('/api/admin/categories');
      const method = isEdit ? 'PUT' : 'POST';

      const payload = {
        name: formState.name.trim(),
        slug: formState.slug.trim().toLowerCase(),
        type: formState.type,
        pillar: formState.pillar,
        description: formState.description.trim() || undefined,
        displayOrder: Number(formState.displayOrder) || 0,
        isPublished: Boolean(formState.isPublished),
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save category');
      }

      setSuccessMsg(isEdit ? 'Category updated successfully!' : 'Category created successfully!');
      setTimeout(() => setSuccessMsg(''), 4000);
      handleCloseModal();
      await loadCategories();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error saving category');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!window.confirm(`Are you sure you want to delete category "${name}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingId(id);
    setError('');

    try {
      const res = await fetch(adminApiUrl(`/api/admin/categories/${id}`), {
        method: 'DELETE',
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete category');
      }

      setSuccessMsg(`Category "${name}" deleted successfully.`);
      setTimeout(() => setSuccessMsg(''), 4000);
      await loadCategories();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error deleting category');
    } finally {
      setDeletingId(null);
    }
  }

  const filteredCategories = categories.filter((c) => {
    if (filterType === 'ALL') return true;
    if (filterType === 'SERVICE') return c.type === 'SERVICE' || (c.type as string) === 'PROJECT';
    return c.type === filterType;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
            Categories & Business Pillars
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Manage category taxonomies for Services, Products, and Case Studies across the 4 Pillars.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-2xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Category</span>
        </button>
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

      {error && !isModalOpen && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span className="font-medium">{error}</span>
          </div>
          <button onClick={() => setError('')} className="text-rose-600 hover:text-rose-800">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 bg-zinc-100 p-1 rounded-xl w-fit border border-zinc-200/70">
        {[
          { id: 'ALL', label: 'All Categories' },
          { id: 'SERVICE', label: 'Services & Projects' },
          { id: 'PRODUCT', label: 'Products' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              filterType === tab.id
                ? 'bg-white text-zinc-900 shadow-2xs font-semibold'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Categories Table */}
      <div className="bg-white border border-zinc-200/80 rounded-xl overflow-hidden shadow-2xs">
        {loading ? (
          <div className="p-12 text-center text-xs text-zinc-500 flex flex-col items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-zinc-400" />
            <span>Loading categories...</span>
          </div>
        ) : filteredCategories.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-600">
              <thead className="bg-zinc-50/80 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold border-b border-zinc-200/80">
                <tr>
                  <th className="px-5 py-3">Category Name</th>
                  <th className="px-5 py-3">Slug</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3">Pillar</th>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/70">
                {filteredCategories.map((cat) => (
                  <tr key={cat._id} className="hover:bg-zinc-50/70 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-zinc-900">
                      <div className="flex items-center gap-2">
                        <Tag className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        <span>{cat.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[11px] text-zinc-500">
                      /{cat.slug}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold border ${
                          cat.type === 'PRODUCT'
                            ? 'bg-amber-50 text-amber-700 border-amber-200/70'
                            : 'bg-blue-50 text-blue-700 border-blue-200/70'
                        }`}
                      >
                        {cat.type === 'PRODUCT' ? 'PRODUCT' : 'SERVICE / PROJECT'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-zinc-600">
                      {cat.pillar.replace(/_/g, ' ')}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-zinc-400">
                      {cat.displayOrder}
                    </td>
                    <td className="px-5 py-3.5">
                      {cat.isPublished ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/80">
                          <Check className="w-2.5 h-2.5" />
                          Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200/80">
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEdit(cat)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-700 hover:text-zinc-950 bg-white hover:bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded-md transition-colors cursor-pointer shadow-2xs"
                        >
                          <Pencil className="w-3 h-3 text-zinc-500" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => handleDelete(cat._id, cat.name)}
                          disabled={deletingId === cat._id}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-600 hover:text-rose-700 bg-white hover:bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-md transition-colors cursor-pointer shadow-2xs disabled:opacity-50"
                        >
                          {deletingId === cat._id ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : (
                            <Trash2 className="w-3 h-3 text-rose-500" />
                          )}
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center text-xs text-zinc-500">
            No categories found matching filter.
          </div>
        )}
      </div>

      {/* Edit / Create Modal Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-xs">
          <div className="bg-white border border-zinc-200 rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95">
            <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between bg-zinc-50/70">
              <div className="flex items-center gap-2">
                <FolderTree className="w-4 h-4 text-zinc-700" />
                <h3 className="text-sm font-bold text-zinc-900">
                  {editingCategory ? 'Edit Category' : 'Create New Category'}
                </h3>
              </div>
              <button
                onClick={handleCloseModal}
                className="text-zinc-400 hover:text-zinc-700 p-1 rounded-lg hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              {error && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{error}</span>
                </div>
              )}

              {/* Name & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="e.g., CCTV Systems"
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.slug}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''),
                      }))
                    }
                    placeholder="cctv-systems"
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs font-mono text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  />
                </div>
              </div>

              {/* Type & Pillar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Category Type *
                  </label>
                  <select
                    value={formState.type}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        type: e.target.value as Category['type'],
                      }))
                    }
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  >
                    {TYPE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Core Business Pillar *
                  </label>
                  <select
                    value={formState.pillar}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        pillar: e.target.value as Category['pillar'],
                      }))
                    }
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  >
                    {PILLAR_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formState.description}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Brief description for catalog grouping..."
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                />
              </div>

              {/* Display Order & Published */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 items-center">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={formState.displayOrder}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        displayOrder: parseInt(e.target.value) || 0,
                      }))
                    }
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs font-mono text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  />
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-zinc-700">
                    <input
                      type="checkbox"
                      checked={formState.isPublished}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          isPublished: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 rounded text-zinc-900 focus:ring-zinc-950"
                    />
                    <span>Publish Immediately</span>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-4 border-t border-zinc-200">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-2xs transition-colors cursor-pointer"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingCategory ? 'Save Changes' : 'Create Category'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
