'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Check, X, Pencil, Trash2, Loader2, ExternalLink } from 'lucide-react';
import { AVAILABILITY_STATUS_LABELS, formatINR, calculateDiscountPercentage } from '@digitek/shared';
import { adminApiUrl, publicSiteUrl } from '@/lib/utils';

interface ProductItem {
  _id: string;
  name: string;
  slug: string;
  sku: string;
  categoryId: { _id: string; name: string } | string;
  sellingPrice?: number | null;
  originalPrice?: number | null;
  discountPercentage?: number | null;
  showPricePublicly: boolean;
  availabilityStatus: 'IN_STOCK' | 'AVAILABLE_ON_REQUEST' | 'OUT_OF_STOCK';
  images?: Array<{ url: string; altText?: string }>;
  isPublished: boolean;
}

export default function ProductsAdminPage() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  async function loadProducts() {
    try {
      setLoading(true);
      const res = await fetch(adminApiUrl('/api/admin/products'));
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load products');
      setProducts(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error loading products');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function handleDelete(id: string, name: string) {
    if (!window.confirm(`Are you sure you want to delete product "${name}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingId(id);
    setError('');

    try {
      const res = await fetch(adminApiUrl(`/api/admin/products/${id}`), {
        method: 'DELETE',
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete product');
      }

      setSuccessMsg(`Product "${name}" deleted successfully.`);
      setTimeout(() => setSuccessMsg(''), 4000);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error deleting product');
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
            Hardware Inventory & Products
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Manage laptops, desktop PCs, components, and CCTV equipment.
          </p>
        </div>

        <Link
          href="/dashboard/products/new"
          className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-2xs transition-colors shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Product</span>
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
            <span>Loading products...</span>
          </div>
        ) : products.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-600">
              <thead className="bg-zinc-50/80 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold border-b border-zinc-200/80">
                <tr>
                  <th className="px-5 py-3">Product</th>
                  <th className="px-5 py-3">SKU</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Price</th>
                  <th className="px-5 py-3">Stock Status</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/70">
                {products.map((product) => {
                  const categoryName =
                    typeof product.categoryId === 'object' && product.categoryId
                      ? product.categoryId.name
                      : 'Unassigned';

                  const statusConfig =
                    AVAILABILITY_STATUS_LABELS[product.availabilityStatus] ||
                    AVAILABILITY_STATUS_LABELS.IN_STOCK;

                  const firstImage = product.images?.[0]?.url;

                  return (
                    <tr key={product._id} className="hover:bg-zinc-50/70 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200/70">
                            {firstImage ? (
                              <Image
                                src={firstImage}
                                alt={product.name}
                                fill
                                unoptimized
                                className="object-contain"
                              />
                            ) : null}
                          </div>
                          <div>
                            <span className="font-semibold text-zinc-900 block">
                              {product.name}
                            </span>
                            <span className="text-[11px] text-zinc-400 font-mono">
                              /{product.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-[11px] text-zinc-600 font-medium">
                        {product.sku}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-zinc-600">
                        {categoryName}
                      </td>
                      <td className="px-5 py-3.5">
                        {product.showPricePublicly ? (
                          <div>
                            <span className="font-semibold text-zinc-900">
                              {formatINR(product.sellingPrice)}
                            </span>
                            {(() => {
                              const discount = calculateDiscountPercentage(
                                product.sellingPrice,
                                product.originalPrice,
                                product.discountPercentage
                              );
                              const hasOriginalPrice =
                                product.originalPrice != null &&
                                product.sellingPrice != null &&
                                product.originalPrice > product.sellingPrice;

                              if (!discount && !hasOriginalPrice) {
                                return null;
                              }

                              return (
                                <div className="flex items-center gap-1.5 mt-0.5">
                                  {hasOriginalPrice && (
                                    <span className="text-[10px] text-zinc-400 line-through">
                                      {formatINR(product.originalPrice!)}
                                    </span>
                                  )}
                                  {discount && (
                                    <span className="inline-flex items-center text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                                      {discount}% OFF
                                    </span>
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                        ) : (
                          <span className="text-zinc-500 italic text-[11px]">Quote</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border ${statusConfig.bgClass} ${statusConfig.textClass} ${statusConfig.borderClass}`}
                        >
                          {statusConfig.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        {product.isPublished ? (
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
                            href={`/dashboard/products/${product._id}`}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-700 hover:text-zinc-950 bg-white hover:bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded-md transition-colors shadow-2xs"
                          >
                            <Pencil className="w-3 h-3 text-zinc-500" />
                            <span>Edit</span>
                          </Link>

                          <a
                            href={publicSiteUrl(`/products/${product.slug}`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-800 bg-white hover:bg-zinc-100 border border-zinc-200 px-2 py-1 rounded-md transition-colors shadow-2xs"
                            title="Preview on public site"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>

                          <button
                            onClick={() => handleDelete(product._id, product.name)}
                            disabled={deletingId === product._id}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-600 hover:text-rose-700 bg-white hover:bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-md transition-colors cursor-pointer shadow-2xs disabled:opacity-50"
                            title="Delete product"
                          >
                            {deletingId === product._id ? (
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
            No products in inventory yet. Click &quot;Add New Product&quot; to add items.
          </div>
        )}
      </div>
    </div>
  );
}
