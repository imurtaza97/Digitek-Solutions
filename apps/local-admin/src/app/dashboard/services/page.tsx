import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Check, X, Star } from 'lucide-react';
import { connectToDatabase, ServiceModel } from '@digitek/database';

export const dynamic = 'force-dynamic';

export default async function ServicesAdminPage() {
  await connectToDatabase();
  const services = await ServiceModel.find()
    .populate('categoryId')
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-zinc-950">
            Services Management
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Create, edit, and publish IT and CCTV services shown on the public website
          </p>
        </div>

        <Link
          href="/dashboard/services/new"
          className="inline-flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </Link>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-600">
            <thead className="bg-zinc-50 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold border-b border-zinc-200">
              <tr>
                <th className="px-5 py-3.5">Service</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Order</th>
                <th className="px-5 py-3.5">Featured</th>
                <th className="px-5 py-3.5">Published</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {services.map((service) => {
                const categoryName =
                  (service.categoryId as unknown as { name?: string })?.name ||
                  'Unassigned';

                return (
                  <tr key={service._id.toString()} className="hover:bg-zinc-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-10 rounded-lg overflow-hidden bg-zinc-100 shrink-0">
                          {service.coverImage?.url && (
                            <Image
                              src={service.coverImage.url}
                              alt={service.title}
                              fill
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <span className="font-semibold text-zinc-950 block">
                            {service.title}
                          </span>
                          <span className="text-xs text-zinc-400 font-mono">
                            /{service.slug}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-zinc-600">
                      {categoryName}
                    </td>
                    <td className="px-5 py-4 text-xs font-mono text-zinc-500">
                      {service.displayOrder}
                    </td>
                    <td className="px-5 py-4">
                      {service.isFeatured ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          <Star className="w-3 h-3 fill-amber-400" />
                          Featured
                        </span>
                      ) : (
                        <span className="text-zinc-400 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      {service.isPublished ? (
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
                        href={`http://localhost:3000/services/${service.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 underline mr-3"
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
