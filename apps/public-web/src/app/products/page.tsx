import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Search } from 'lucide-react';
import { getProducts, getCategories } from '@/lib/data';
import { ProductCard } from '@/components/ProductCard';

export const metadata: Metadata = {
  title: 'Computer Sales, Laptops & CCTV Equipment | Digitek Solutions',
  description:
    'Browse desktop computers, branded laptops, NVMe SSDs, RAM upgrades, and CCTV surveillance equipment available at Digitek Solutions Viramgam.',
};

export const revalidate = 60;

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    q?: string;
    status?: string;
  }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const { category, q, status } = await searchParams;

  const [products, categories] = await Promise.all([
    getProducts({ categorySlug: category, query: q, status }),
    getCategories('PRODUCT'),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-8">
        <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
          Hardware Catalogue
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
          Computer Hardware & CCTV Equipment
        </h1>
        <p className="text-zinc-600 text-base mt-2">
          Genuine components, business laptops, assembled desktop PCs, and complete security camera kits available for immediate dispatch or in-store purchase in Viramgam.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        {/* Search Bar */}
        <form method="GET" action="/products" className="relative flex-1 max-w-md">
          {category && <input type="hidden" name="category" value={category} />}
          {status && <input type="hidden" name="status" value={status} />}
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            name="q"
            defaultValue={q || ''}
            placeholder="Search by product name, SKU, or specs..."
            className="w-full bg-white border border-zinc-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
          />
        </form>

        {/* Stock Filter Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-zinc-500">Stock:</span>
          <div className="flex items-center gap-1">
            <Link
              href={`/products${category ? `?category=${category}` : ''}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                !status ? 'bg-zinc-950 text-white' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              All
            </Link>
            <Link
              href={`/products?status=IN_STOCK${category ? `&category=${category}` : ''}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                status === 'IN_STOCK'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              In Stock
            </Link>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-zinc-200">
        <Link
          href={`/products${status ? `?status=${status}` : ''}`}
          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
            !category
              ? 'bg-zinc-950 text-white shadow-sm'
              : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
          }`}
        >
          All Hardware
        </Link>
        {categories.map((cat) => {
          const isActive = category === cat.slug;
          return (
            <Link
              key={cat._id}
              href={`/products?category=${cat.slug}${status ? `&status=${status}` : ''}`}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                isActive
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {cat.name}
            </Link>
          );
        })}
      </div>

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-zinc-50 rounded-2xl border border-zinc-200">
          <p className="text-zinc-500 text-base">
            No products found matching your search criteria.
          </p>
          <Link
            href="/products"
            className="inline-block mt-4 text-xs font-semibold text-zinc-950 underline"
          >
            Clear filters & view all products
          </Link>
        </div>
      )}
    </div>
  );
}
