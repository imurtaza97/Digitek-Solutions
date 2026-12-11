import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { IService } from '@digitek/shared';

export function ServiceCard({ service }: { service: IService }) {
  const categoryName =
    typeof service.categoryId === 'object' && service.categoryId
      ? service.categoryId.name
      : 'Service';

  return (
    <div className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-zinc-400 hover:shadow-md transition-all duration-200">
      {/* Thumbnail Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
        <Image
          src={service.coverImage.url}
          alt={service.coverImage.altText || service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-xs text-white text-[11px] font-medium tracking-wide uppercase px-2.5 py-1 rounded-md">
          {categoryName}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-lg text-zinc-900 group-hover:text-zinc-700 transition-colors line-clamp-1">
            <Link href={`/services/${service.slug}`}>{service.title}</Link>
          </h3>
          <p className="text-zinc-600 text-sm mt-2 line-clamp-2 leading-relaxed">
            {service.shortDescription}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between">
          <span className="text-xs text-zinc-400 font-medium">On-Site & Workshop</span>
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:text-zinc-600 transition-colors group/link"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover/link:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
