import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Check, X, Star } from 'lucide-react';
import { connectToDatabase, ProductModel } from '@digitek/database';
import { AVAILABILITY_STATUS_LABELS, formatINR } from '@digitek/shared';

export const dynamic = 'force-dynamic';

export default async function ProductsAdminPage() {
  await connectToDatabase();
  const products = await ProductModel.find()
    .populate('categoryId')
    .sort({ createdAt: -1 })
    .lean();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-zinc-950">
            Hardware Inventory & Products
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Manage laptops, desktop PCs, components, and CCTV equipment
          </p>
        </div>

        <Link
          href="/dashboard/products/new"
          className="inline-flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-600">
            <thead className="bg-zinc-50 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold border-b border-zinc-200">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-5 py-3.5">SKU</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Stock Status</th>
                <th className="px-5 py-3.5">Published</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {products.map((product) => {
                const categoryName =
                  (product.categoryId as unknown as { name?: string })?.name ||
                  'Unassigned';

                const statusConfig =
                  AVAILABILITY_STATUS_LABELS[product.availabilityStatus] ||
                  AVAILABILITY_STATUS_LABELS.IN_STOCK;

                const firstImage = product.images?.[0]?.url;

                return (
                  <tr key={product._id.toString()} className="hover:bg-zinc-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200">
                          {firstImage && (
                            <Image
                              src={firstImage}
                              alt={product.name}
                              fill
                              className="object-contain"
                            />
                          )}
                        </div>
                        <div>
                          <span className="font-semibold text-zinc-950 block">
                            {product.name}
                          </span>
                          <span className="text-xs text-zinc-400 font-mono">
                            /{product.slug}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-mono font-medium text-zinc-600">
                      {product.sku}
                    </td>
                    <td className="px-5 py-4 text-xs text-zinc-600">
                      {categoryName}
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-zinc-950">
                      {product.showPricePublicly
                        ? formatINR(product.sellingPrice)
                        : 'Hidden (Quote)'}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${statusConfig.bgClass} ${statusConfig.textClass} ${statusConfig.borderClass}`}
                      >
                        {statusConfig.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {product.isPublished ? (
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
                        href={`http://localhost:3000/products/${product.slug}`}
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
