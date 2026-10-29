import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Wrench,
  CheckCircle2,
  Clock,
  Sparkles,
  MapPin,
} from 'lucide-react';
import {
  getFeaturedServices,
  getFeaturedProducts,
  getFeaturedProjects,
  getBusinessSettings,
} from '@/lib/data';
import { PillarGrid } from '@/components/PillarGrid';
import { ServiceCard } from '@/components/ServiceCard';
import { ProductCard } from '@/components/ProductCard';
import { ProjectCard } from '@/components/ProjectCard';
import { generateWhatsAppLink } from '@digitek/shared';

// Revalidate every 60 seconds (ISR)
export const revalidate = 60;

export default async function HomePage() {
  const [settings, featuredServices, featuredProducts, featuredProjects] =
    await Promise.all([
      getBusinessSettings(),
      getFeaturedServices(),
      getFeaturedProducts(),
      getFeaturedProjects(),
    ]);

  const whatsappHeroUrl = generateWhatsAppLink(
    settings.whatsappNumber || '919825012345',
    'Hello Digitek Solutions, I would like to enquire about your IT & CCTV services in Viramgam.'
  );

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-zinc-950 text-white pt-20 pb-24 border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Viramgam & Gujarat’s Trusted IT & Security Partner</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Precision IT Solutions, Hardware Sales & Security Systems.
            </h1>

            <p className="text-lg sm:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl">
              From chip-level laptop repairs and high-speed custom workstations to enterprise networking and high-definition CCTV surveillance across Viramgam.
            </p>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-medium text-base px-6 py-3.5 rounded-xl shadow-lg transition-all active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                <span>Enquire on WhatsApp</span>
              </a>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 font-medium text-base px-6 py-3.5 rounded-xl transition-all"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 border-t border-zinc-900 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-zinc-400 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Genuine Hardware</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Fast Local Response</span>
              </div>
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Chip-Level Repair</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Warranty Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 4 CORE BUSINESS PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
              What We Do
            </span>
            <h2 className="text-3xl font-extrabold text-zinc-950 tracking-tight">
              4 Pillars of Technical Excellence
            </h2>
          </div>
          <p className="text-zinc-500 text-sm max-w-md">
            Delivering end-to-end computing, security infrastructure, and digital engineering under one reliable roof.
          </p>
        </div>

        <PillarGrid />
      </section>

      {/* 3. FEATURED SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
              Specialized Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
              Expert IT & CCTV Services
            </h2>
          </div>
          <Link
            href="/services"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-zinc-600 transition-colors"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>

        <div className="sm:hidden mt-6 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS & HARDWARE */}
      <section className="bg-zinc-50 py-16 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
                Hardware Store
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                Featured Computers & Accessories
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-zinc-600 transition-colors"
            >
              <span>Explore Full Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          <div className="sm:hidden mt-6 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950"
            >
              <span>Explore Full Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. RECENT PROJECTS & DEPLOYMENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
              Field Deployments
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
              Recent Case Studies & Installations
            </h2>
          </div>
          <Link
            href="/projects"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-zinc-600 transition-colors"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      </section>

      {/* 6. LOCAL PRESENCE & TRUST SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-zinc-900 rounded-3xl text-white p-8 sm:p-12 border border-zinc-800">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-zinc-400 font-bold">
                Why Digitek Solutions
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight">
                Viramgam’s Dedicated IT Infrastructure Partner
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Whether you need urgent laptop motherboard repairs, a secure 16-camera CCTV setup for your factory, or a custom business application, we bring technical transparency, genuine replacement parts, and direct local accountability.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Physical shop on Station Road, Viramgam for in-person support.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Transparent diagnostics with upfront pricing and zero hidden fees.</span>
                </div>
              </div>
            </div>

            <div className="bg-zinc-950 rounded-2xl p-6 border border-zinc-800 space-y-4">
              <h3 className="text-lg font-bold text-white">
                Have a Question or Requirement?
              </h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Reach out to our technical team directly. We are ready to assist with quotations, component compatibility, or on-site site surveys.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white text-sm font-medium py-3 rounded-xl hover:bg-[#20ba5a] transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                  <span>WhatsApp Chat</span>
                </a>
                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium py-3 rounded-xl transition-all border border-zinc-700"
                >
                  <span>Submit Enquiry Form</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
