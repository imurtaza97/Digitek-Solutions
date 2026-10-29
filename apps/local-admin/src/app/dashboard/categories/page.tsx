import React from 'react';
import { connectToDatabase, CategoryModel } from '@digitek/database';

export const dynamic = 'force-dynamic';

export default async function CategoriesAdminPage() {
  await connectToDatabase();
  const categories = await CategoryModel.find()
    .sort({ pillar: 1, type: 1, displayOrder: 1 })
    .lean();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-zinc-950">
          Categories & Business Pillars
        </h1>
        <p className="text-xs text-zinc-500 mt-1">
          Unified category discriminator managing Services, Hardware Products, and Case Studies across the 4 Pillars
        </p>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-600">
            <thead className="bg-zinc-50 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold border-b border-zinc-200">
              <tr>
                <th className="px-5 py-3.5">Category Name</th>
                <th className="px-5 py-3.5">Slug</th>
                <th className="px-5 py-3.5">Type</th>
                <th className="px-5 py-3.5">Core Pillar</th>
                <th className="px-5 py-3.5">Order</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {categories.map((cat) => (
                <tr key={cat._id.toString()} className="hover:bg-zinc-50/70">
                  <td className="px-5 py-3.5 font-semibold text-zinc-950">
                    {cat.name}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-zinc-500">
                    /{cat.slug}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[11px] font-semibold bg-zinc-100 text-zinc-800 px-2 py-0.5 rounded">
                      {cat.type}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-zinc-600">
                    {cat.pillar.replace('_', ' ')}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-zinc-400">
                    {cat.displayOrder}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
