import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  IProduct,
  AVAILABILITY_STATUS_LABELS,
  formatINR,
  calculateDiscountPercentage,
  generateWhatsAppLink,
} from '@digitek/shared';

export function ProductCard({ product }: { product: IProduct }) {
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

  const firstImage =
    product.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=800&q=80';

  const whatsappUrl = generateWhatsAppLink(
    '917984348018',
    `Hello Digitek Solutions, I would like to check availability for: "${product.name}" (SKU: ${product.sku}).`
  );

  return (
    <div className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-zinc-400 hover:shadow-md transition-all duration-200">
      {/* Image Container with Badges */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square w-full bg-zinc-50 overflow-hidden p-0 flex items-center justify-center block"
      >
        <div className="relative w-full h-full">
          <Image
            src={firstImage}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Discount Badge */}
        {discount && product.showPricePublicly && (
          <div className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-xs">
            {discount}% OFF
          </div>
        )}

        {/* Stock Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${statusConfig.bgClass} ${statusConfig.textClass} ${statusConfig.borderClass}`}
          >
            {statusConfig.label}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-zinc-950 text-base line-clamp-1 group-hover:text-zinc-700 transition-colors">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="text-xs text-zinc-500 mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Price & Action Row */}
        <div className="mt-5 pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-semibold">
              Price
            </span>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-base font-bold text-zinc-950">
                {displayPrice}
              </span>
              {discount && product.showPricePublicly && product.originalPrice && (
                <span className="text-xs text-zinc-400 line-through font-normal">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-all shadow-xs active:scale-95 shrink-0"
            title="Enquire on WhatsApp"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
