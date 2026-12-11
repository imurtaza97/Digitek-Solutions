import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import {
  ChevronRight,
  Phone,
  ShieldCheck,
  Truck,
  RotateCcw,
} from 'lucide-react';
import { getProductBySlug } from '@/lib/data';
import { EnquiryForm } from '@/components/EnquiryForm';
import { FormattedContent } from '@/components/FormattedContent';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import {
  AVAILABILITY_STATUS_LABELS,
  formatINR,
  generateWhatsAppLink,
  calculateDiscountPercentage,
} from '@digitek/shared';

export const revalidate = 60;

interface ProductDetailProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  return {
    title: `${product.name} | Digitek Solutions`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const categoryName =
    typeof product.categoryId === 'object' && product.categoryId
      ? product.categoryId.name
      : 'Hardware';

  const statusConfig =
    AVAILABILITY_STATUS_LABELS[product.availabilityStatus] ||
    AVAILABILITY_STATUS_LABELS.IN_STOCK;

  const discount = calculateDiscountPercentage(
    product.sellingPrice,
    product.originalPrice,
    product.discountPercentage
  );

  const displayPrice = product.showPricePublicly
    ? formatINR(product.sellingPrice)
    : 'Contact for Price';

  const primaryImage =
    product.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=800&q=80';

  const whatsappUrl = generateWhatsAppLink(
    '917984348018',
    `Hello Digitek Solutions, I want to enquire about availability and price for: "${product.name}" (SKU: ${product.sku}).`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
        <Link href="/" className="hover:text-zinc-950 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
        <Link href="/products" className="hover:text-zinc-950 transition-colors">
          Products
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
        <span className="text-zinc-950 font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Col: Product Image (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative aspect-square w-full rounded-2xl bg-zinc-50 border border-zinc-200 overflow-hidden p-8 flex items-center justify-center">
            <div className="relative w-full h-full">
              <Image
                src={primaryImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain"
              />
            </div>

            <div className="absolute top-4 right-4">
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig.bgClass} ${statusConfig.textClass} ${statusConfig.borderClass}`}
              >
                {statusConfig.label}
              </span>
            </div>
          </div>

          {/* Value Badges */}
          <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[11px] text-zinc-600">
            <div className="bg-zinc-50 p-2.5 rounded-lg border border-zinc-200 flex flex-col items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Genuine</span>
            </div>
            <div className="bg-zinc-50 p-2.5 rounded-lg border border-zinc-200 flex flex-col items-center gap-1">
              <Truck className="w-4 h-4 text-zinc-800" />
              <span>Store Pickup / Delivery</span>
            </div>
            <div className="bg-zinc-50 p-2.5 rounded-lg border border-zinc-200 flex flex-col items-center gap-1">
              <RotateCcw className="w-4 h-4 text-zinc-800" />
              <span>Warranty Backed</span>
            </div>
          </div>
        </div>

        {/* Center / Right Col: Info, Specs, Actions (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs uppercase font-bold tracking-wider text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded">
                {categoryName}
              </span>
              <span className="text-xs font-mono text-zinc-400">
                SKU: {product.sku}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
              {product.name}
            </h1>

            <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Price Box */}
            <div className="mt-6 p-5 rounded-2xl bg-zinc-50 border border-zinc-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold block mb-0.5">
                  Price
                </span>
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <span className="text-2xl sm:text-3xl font-extrabold text-zinc-950">
                    {displayPrice}
                  </span>
                  {discount && product.showPricePublicly && product.originalPrice && (
                    <span className="text-base text-zinc-400 line-through font-normal">
                      {formatINR(product.originalPrice)}
                    </span>
                  )}
                  {discount && product.showPricePublicly && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200">
                      {discount}% OFF
                    </span>
                  )}
                </div>
                {discount && product.showPricePublicly && product.originalPrice && product.sellingPrice && (
                  <span className="text-xs text-emerald-600 font-medium block mt-1">
                    You save {formatINR(product.originalPrice - product.sellingPrice)} ({discount}%)
                  </span>
                )}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-md shadow-emerald-500/20 transition-all active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Technical Specifications Table */}
          {product.specifications && product.specifications.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-zinc-950 mb-3">
                Technical Specifications
              </h2>
              <div className="border border-zinc-200 rounded-xl overflow-hidden divide-y divide-zinc-200">
                {product.specifications.map((spec, i) => (
                  <div
                    key={i}
                    className={`grid grid-cols-3 text-sm p-3.5 ${
                      i % 2 === 0 ? 'bg-white' : 'bg-zinc-50/60'
                    }`}
                  >
                    <span className="font-medium text-zinc-500">{spec.key}</span>
                    <span className="col-span-2 text-zinc-900 font-medium">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Description */}
          {product.detailedDescription && (
            <div>
              <h2 className="text-lg font-bold text-zinc-950 mb-3">
                Product Details
              </h2>
              <FormattedContent content={product.detailedDescription} />
            </div>
          )}

          {/* Direct Enquiry Form */}
          <div className="pt-4 border-t border-zinc-200">
            <h3 className="text-base font-bold text-zinc-950 mb-2">
              Interested in this item?
            </h3>
            <p className="text-xs text-zinc-500 mb-4">
              Send us an enquiry with your contact number and our store team will check current inventory and get back to you.
            </p>
            <EnquiryForm
              compact
              initialSubject="PRODUCT_ENQUIRY"
              referenceItem={{
                itemType: 'PRODUCT',
                itemName: product.name,
                itemSkuOrSlug: product.sku,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
