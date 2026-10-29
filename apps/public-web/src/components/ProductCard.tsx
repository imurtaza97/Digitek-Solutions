import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, ArrowRight } from 'lucide-react';
import {
  IProduct,
  AVAILABILITY_STATUS_LABELS,
  formatINR,
  generateWhatsAppLink,
} from '@digitek/shared';

export function ProductCard({ product }: { product: IProduct }) {
  const categoryName =
    typeof product.categoryId === 'object' && product.categoryId
      ? product.categoryId.name
      : 'Hardware';

  const statusConfig =
    AVAILABILITY_STATUS_LABELS[product.availabilityStatus] ||
    AVAILABILITY_STATUS_LABELS.IN_STOCK;

  const displayPrice = product.showPricePublicly
    ? formatINR(product.sellingPrice)
    : 'Contact for Price';

  const firstImage = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=800&q=80';

  const whatsappUrl = generateWhatsAppLink(
    '919825012345',
    `Hello Digitek Solutions, I would like to check availability for: "${product.name}" (SKU: ${product.sku}).`
  );

  return (
    <div className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-zinc-400 hover:shadow-md transition-all duration-200">
      {/* Image Container with Badges */}
      <div className="relative aspect-square w-full bg-zinc-50 overflow-hidden p-6 flex items-center justify-center">
        <div className="relative w-full h-full">
          <Image
            src={firstImage}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Stock Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${statusConfig.bgClass} ${statusConfig.textClass} ${statusConfig.borderClass}`}
          >
            {statusConfig.label}
          </span>
        </div>

        {/* Category Pill */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-zinc-600 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-zinc-200">
          {categoryName}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-mono text-zinc-400 block tracking-wider">
            SKU: {product.sku}
          </span>
          <h3 className="font-semibold text-zinc-950 text-base mt-1 line-clamp-1 group-hover:text-zinc-700 transition-colors">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="text-xs text-zinc-500 mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Price & Action Row */}
        <div className="mt-5 pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-semibold">
              Price
            </span>
            <span className="text-base font-bold text-zinc-950">
              {displayPrice}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={`/products/${product.slug}`}
              className="p-2 rounded-lg text-zinc-700 hover:bg-zinc-100 transition-colors"
              title="View Specifications"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-medium px-3 py-2 rounded-lg transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white text-[#25D366]" />
              <span>Enquire</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
