'use client';

import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2, Loader2, Save } from 'lucide-react';
import { adminApiUrl } from '@/lib/utils';

interface CategoryOption {
  _id: string;
  name: string;
  pillar: string;
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditProductPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);

  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    sku: '',
    categoryId: '',
    originalPrice: '' as string | number,
    sellingPrice: '' as string | number,
    discountPercentage: '' as string | number,
    showPricePublicly: true,
    availabilityStatus: 'IN_STOCK',
    shortDescription: '',
    detailedDescription: '',
    images: [
      {
        url: '',
        fileId: 'prod_default',
        altText: '',
      },
    ],
    specifications: [
      { key: 'Warranty', value: '1 Year Digitek Solutions On-Site Warranty' },
    ],
    isFeatured: false,
    isPublished: true,
  });

  useEffect(() => {
    async function init() {
      try {
        setLoading(true);
        const [catRes, prodRes] = await Promise.all([
          fetch(adminApiUrl('/api/admin/categories')),
          fetch(adminApiUrl(`/api/admin/products/${id}`)),
        ]);

        const catData = await catRes.json();
        const prodData = await prodRes.json();

        if (!prodRes.ok) {
          throw new Error(prodData.error || 'Failed to load product');
        }

        const productCats = (catData || []).filter(
          (c: { type: string }) => c.type === 'PRODUCT'
        );
        setCategories(productCats);

        const categoryId =
          typeof prodData.categoryId === 'object' && prodData.categoryId
            ? prodData.categoryId._id
            : prodData.categoryId || '';

        setFormData({
          name: prodData.name || '',
          slug: prodData.slug || '',
          sku: prodData.sku || '',
          categoryId,
          originalPrice: prodData.originalPrice ?? '',
          sellingPrice: prodData.sellingPrice ?? '',
          discountPercentage: prodData.discountPercentage ?? '',
          showPricePublicly: prodData.showPricePublicly ?? true,
          availabilityStatus: prodData.availabilityStatus || 'IN_STOCK',
          shortDescription: prodData.shortDescription || '',
          detailedDescription: prodData.detailedDescription || '',
          images:
            prodData.images && prodData.images.length > 0
              ? prodData.images
              : [{ url: '', fileId: 'prod_default', altText: '' }],
          specifications:
            prodData.specifications && prodData.specifications.length > 0
              ? prodData.specifications
              : [{ key: 'Warranty', value: '1 Year Digitek Solutions On-Site Warranty' }],
          isFeatured: prodData.isFeatured ?? false,
          isPublished: prodData.isPublished ?? true,
        });
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Error loading product');
      } finally {
        setLoading(false);
      }
    }

    init();
  }, [id]);

  function handleNameChange(val: string) {
    setFormData((prev) => ({
      ...prev,
      name: val,
    }));
  }

  function handleOriginalPriceChange(val: string) {
    const orig = parseFloat(val);
    const disc = parseFloat(formData.discountPercentage as string);
    let updatedSelling = formData.sellingPrice;

    if (!isNaN(orig) && !isNaN(disc) && disc >= 0 && disc <= 100) {
      updatedSelling = Math.round(orig * (1 - disc / 100));
    }

    setFormData((prev) => ({
      ...prev,
      originalPrice: val,
      sellingPrice: updatedSelling,
    }));
  }

  function handleDiscountChange(val: string) {
    const disc = parseFloat(val);
    const orig = parseFloat(formData.originalPrice as string);
    let updatedSelling = formData.sellingPrice;

    if (!isNaN(orig) && !isNaN(disc) && disc >= 0 && disc <= 100) {
      updatedSelling = Math.round(orig * (1 - disc / 100));
    }

    setFormData((prev) => ({
      ...prev,
      discountPercentage: val,
      sellingPrice: updatedSelling,
    }));
  }

  function handleSellingPriceChange(val: string) {
    const sell = parseFloat(val);
    const orig = parseFloat(formData.originalPrice as string);
    let updatedDisc = formData.discountPercentage;

    if (!isNaN(orig) && !isNaN(sell) && orig > sell && orig > 0) {
      updatedDisc = Math.round(((orig - sell) / orig) * 100);
    }

    setFormData((prev) => ({
      ...prev,
      sellingPrice: val,
      discountPercentage: updatedDisc,
    }));
  }

  function addSpecification() {
    setFormData((prev) => ({
      ...prev,
      specifications: [...prev.specifications, { key: '', value: '' }],
    }));
  }

  function updateSpecification(index: number, field: 'key' | 'value', val: string) {
    const updated = [...formData.specifications];
    updated[index][field] = val;
    setFormData((prev) => ({ ...prev, specifications: updated }));
  }

  function removeSpecification(index: number) {
    setFormData((prev) => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== index),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const payload = {
        ...formData,
        originalPrice:
          formData.originalPrice !== '' && formData.originalPrice !== null
            ? Number(formData.originalPrice)
            : null,
        sellingPrice:
          formData.sellingPrice !== '' && formData.sellingPrice !== null
            ? Number(formData.sellingPrice)
            : null,
        discountPercentage:
          formData.discountPercentage !== '' && formData.discountPercentage !== null
            ? Number(formData.discountPercentage)
            : null,
        specifications: formData.specifications.filter((s) => s.key && s.value),
      };

      const res = await fetch(adminApiUrl(`/api/admin/products/${id}`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update product');
      }

      router.push('/dashboard/products');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error updating product');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
      return;
    }

    setDeleting(true);
    try {
      const res = await fetch(adminApiUrl(`/api/admin/products/${id}`), {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete product');
      }
      router.push('/dashboard/products');
      router.refresh();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Error deleting product');
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <Loader2 className="w-6 h-6 animate-spin text-zinc-400" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/products"
            className="p-2 rounded-lg bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-zinc-950">Edit Product</h1>
            <p className="text-xs text-zinc-500">
              Update pricing, discounts, specifications, and inventory details
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 border border-rose-200 rounded-lg transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>{deleting ? 'Deleting...' : 'Delete Product'}</span>
        </button>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        {error && (
          <div className="mb-6 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Product Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. HP Pavilion 15 Core i5 Laptop"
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
                className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-700 font-mono focus:outline-none focus:ring-2 focus:ring-zinc-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                SKU / Item Code <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.sku}
                onChange={(e) =>
                  setFormData({ ...formData, sku: e.target.value })
                }
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 uppercase font-mono focus:outline-none focus:ring-2 focus:ring-zinc-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Category <span className="text-rose-500">*</span>
              </label>
              <select
                required
                value={formData.categoryId}
                onChange={(e) =>
                  setFormData({ ...formData, categoryId: e.target.value })
                }
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name} ({cat.pillar})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Stock Availability
              </label>
              <select
                value={formData.availabilityStatus}
                onChange={(e) =>
                  setFormData({ ...formData, availabilityStatus: e.target.value })
                }
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
              >
                <option value="IN_STOCK">In Stock</option>
                <option value="AVAILABLE_ON_REQUEST">Available on Request</option>
                <option value="OUT_OF_STOCK">Out of Stock</option>
                <option value="DISCONTINUED">Discontinued</option>
              </select>
            </div>
          </div>

          {/* Pricing & Discount Section */}
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 sm:p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-950">
              Pricing & Discount Settings
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Original MRP (INR ₹)
                </label>
                <input
                  type="number"
                  value={formData.originalPrice}
                  onChange={(e) => handleOriginalPriceChange(e.target.value)}
                  placeholder="e.g. 49990"
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
                />
                <span className="text-[10px] text-zinc-400 mt-1 block">
                  Original regular price before discount
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Discount (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.discountPercentage}
                  onChange={(e) => handleDiscountChange(e.target.value)}
                  placeholder="e.g. 15"
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
                />
                <span className="text-[10px] text-zinc-400 mt-1 block">
                  Discount percentage applied
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Selling / Offer Price (INR ₹)
                </label>
                <input
                  type="number"
                  value={formData.sellingPrice}
                  onChange={(e) => handleSellingPriceChange(e.target.value)}
                  placeholder="e.g. 42500"
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 font-semibold focus:outline-none focus:ring-2 focus:ring-zinc-950"
                />
                <span className="text-[10px] text-zinc-400 mt-1 block">
                  Final price payable by customer
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-zinc-200/70 flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.showPricePublicly}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      showPricePublicly: e.target.checked,
                    })
                  }
                  className="w-4 h-4 rounded text-zinc-950 focus:ring-zinc-950"
                />
                <span className="text-sm font-medium text-zinc-800">
                  Display Price Publicly
                </span>
              </label>

              {formData.originalPrice && formData.sellingPrice && Number(formData.originalPrice) > Number(formData.sellingPrice) && (
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  Discount: {formData.discountPercentage}% OFF (Save ₹{Number(formData.originalPrice) - Number(formData.sellingPrice)})
                </span>
              )}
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
              placeholder="e.g. Intel Core i5 12th Gen, 16GB RAM, 512GB SSD, 15.6 FHD Display..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Product Image URL <span className="text-rose-500">*</span>
            </label>
            <input
              type="url"
              required
              value={formData.images[0]?.url || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  images: [{ ...formData.images[0], url: e.target.value }],
                })
              }
              placeholder="https://images.unsplash.com/... or https://ik.imagekit.io/..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
            />
          </div>

          {/* Dynamic Specifications */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-zinc-700">
                Key Specifications Table
              </label>
              <button
                type="button"
                onClick={addSpecification}
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Spec Row</span>
              </button>
            </div>

            <div className="space-y-2">
              {formData.specifications.map((spec, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={spec.key}
                    onChange={(e) =>
                      updateSpecification(index, 'key', e.target.value)
                    }
                    placeholder="e.g. Processor"
                    className="w-1/3 bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
                  />
                  <input
                    type="text"
                    value={spec.value}
                    onChange={(e) =>
                      updateSpecification(index, 'value', e.target.value)
                    }
                    placeholder="e.g. Intel Core i5-12400"
                    className="flex-1 bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950"
                  />
                  <button
                    type="button"
                    onClick={() => removeSpecification(index)}
                    className="p-2 text-zinc-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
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
              href="/dashboard/products"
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
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Update Product</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

