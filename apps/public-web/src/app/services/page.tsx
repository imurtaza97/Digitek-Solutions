import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { getAllServices } from '@/lib/data';
import { ServiceCard } from '@/components/ServiceCard';
import { BUSINESS_PILLARS } from '@digitek/shared';

export const metadata: Metadata = {
  title: 'IT Services & Security Solutions',
  description:
    'Comprehensive IT services: Computer & laptop repairs, structured network cabling, business software engineering, and HD CCTV camera installations.',
};

export const revalidate = 60;

interface ServicesPageProps {
  searchParams: Promise<{
    pillar?: string;
  }>;
}

export default async function ServicesPage({
  searchParams,
}: ServicesPageProps) {
  const { pillar } = await searchParams;
  const services = await getAllServices(pillar);

  const pillarsList = [
    { id: 'ALL', label: 'All Services', href: '/services' },
    ...Object.values(BUSINESS_PILLARS).map((p) => ({
      id: p.id,
      label: p.title,
      href: `/services?pillar=${p.id}`,
    })),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header with Contact Button */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
            Technical Expertise
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            IT Services & CCTV Solutions
          </h1>
          <p className="text-zinc-600 text-base mt-2">
            Specialized computer repair, hardware diagnostics, enterprise networking, and security camera installations.
          </p>
        </div>
        <div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-semibold tracking-tight transition-all shadow-sm shrink-0 active:scale-95 group"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Pillar Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-zinc-200">
        {pillarsList.map((item) => {
          const isActive =
            item.id === 'ALL'
              ? !pillar
              : pillar === item.id;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                isActive
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Services Grid */}
      {services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-zinc-50 rounded-2xl border border-zinc-200">
          <p className="text-zinc-500 text-base">
            No services found under this category at the moment.
          </p>
          <Link
            href="/services"
            className="inline-block mt-4 text-xs font-semibold text-zinc-950 underline"
          >
            View all services
          </Link>
        </div>
      )}
      {/* Bottom CTA Banner */}
      <div className="mt-16 bg-zinc-950 text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            Need a tailored IT or Security consultation?
          </h2>
          <p className="text-zinc-400 text-sm mt-1 max-w-xl">
            Our certified hardware and network engineers are ready to assess your requirements and deliver prompt on-site solutions.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-zinc-950 hover:bg-zinc-100 text-sm font-semibold tracking-tight transition-all shadow-md shrink-0 active:scale-95 group"
        >
          <span>Speak with an Expert</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
