import React from 'react';
import Link from 'next/link';
import { Code2, Server, Laptop, ShieldCheck, ArrowRight } from 'lucide-react';
import { BUSINESS_PILLARS, PillarType } from '@digitek/shared';

const ICONS: Record<string, React.ElementType> = {
  Code2,
  Server,
  Laptop,
  ShieldCheck,
};

export function PillarGrid() {
  const pillars = Object.values(BUSINESS_PILLARS);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {pillars.map((pillar) => {
        const IconComponent = ICONS[pillar.iconName] || Server;
        const targetUrl =
          pillar.id === 'COMPUTER_SALES'
            ? '/products'
            : `/services?pillar=${pillar.id}`;

        return (
          <Link
            key={pillar.id}
            href={targetUrl}
            className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-950 hover:shadow-lg transition-all duration-300"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-zinc-950 text-white flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                <IconComponent className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-zinc-950 group-hover:text-zinc-800 transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm text-zinc-600 mt-2.5 leading-relaxed">
                {pillar.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-900 group-hover:text-zinc-950">
              <span>Explore Pillar</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
