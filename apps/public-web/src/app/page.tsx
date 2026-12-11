import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Wrench,
  CheckCircle2,
  Clock,
  Sparkles,
  MapPin,
  Cpu,
  Phone,
  HardDrive,
  Camera,
  Code2,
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
import { TechGridBackground } from '@/components/TechGridBackground';
import { BusinessStatusBadge } from '@/components/BusinessStatusBadge';
import { ScrollReveal } from '@/components/ScrollReveal';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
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
    settings.whatsappNumber || '',
    'Hello Digitek Solutions, I would like to enquire about your IT & CCTV services.'
  );

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-16 sm:pt-20 pb-20 sm:pb-24 border-b border-zinc-200/80 bg-white">
        {/* Modern Precision Dot-Grid with Radial Mask & Spotlight */}
        <TechGridBackground />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Core Messaging & CTAs */}
            <ScrollReveal direction="right" duration={700} className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-zinc-200/90 shadow-xs text-xs font-semibold text-zinc-700">
                <span>Enterprise Technology Partner</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-950 leading-[1.12]">
                Software, IT Hardware &{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-zinc-900">
                  Security Solutions
                </span>
                .
              </h1>

              <p className="text-lg sm:text-xl text-zinc-600 font-normal leading-relaxed max-w-2xl">
                Simple, reliable, and complete services: Software Solutions, IT Hardware Solutions, and Networking and Security Solutions.
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold text-base px-6 py-3.5 rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-300 font-semibold text-base px-6 py-3.5 rounded-xl shadow-xs hover:border-zinc-400 transition-all active:scale-[0.98]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 text-zinc-500" />
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-zinc-200/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-zinc-600 font-medium">
                <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xs p-2.5 rounded-lg border border-zinc-200/60 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Genuine Hardware</span>
                </div>
                <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xs p-2.5 rounded-lg border border-zinc-200/60 shadow-2xs">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Fast Local Response</span>
                </div>
                <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xs p-2.5 rounded-lg border border-zinc-200/60 shadow-2xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Warranty Support</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: High-Tech Service Hub Showcase Card */}
            <ScrollReveal direction="left" delay={150} duration={700} className="lg:col-span-5">
              <div className="bg-white/85 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-zinc-200/90 shadow-xl shadow-zinc-200/50 space-y-5">
                {/* Hub Header */}
                <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-950 flex items-center justify-center text-white shadow-xs">
                      <Cpu className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-zinc-950">Digitek Solutions</h3>
                      <p className="text-xs text-zinc-500">Hardware & IT Support</p>
                    </div>
                  </div>
                  <BusinessStatusBadge />
                </div>

                {/* Service Highlights */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-zinc-50/80 hover:bg-zinc-100/70 transition-colors border border-zinc-100 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200/80 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs text-emerald-600">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-900">Software Solutions.</h4>
                      <p className="text-[11px] text-zinc-500 leading-snug mt-0.5">
                        Custom web applications, digital workflow automation, and business systems.
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-zinc-50/80 hover:bg-zinc-100/70 transition-colors border border-zinc-100 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200/80 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs text-emerald-600">
                      <HardDrive className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-900">IT Hardware Solutions.</h4>
                      <p className="text-[11px] text-zinc-500 leading-snug mt-0.5">
                        Desktop computers, laptops, diagnostics, component upgrades, and genuine parts.
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-zinc-50/80 hover:bg-zinc-100/70 transition-colors border border-zinc-100 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200/80 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs text-emerald-600">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-900">Networking and Security Solutions.</h4>
                      <p className="text-[11px] text-zinc-500 leading-snug mt-0.5">
                        HD CCTV surveillance, IP cameras, structured network cabling, and AMC maintenance.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 100% Genuine Parts Trust Commitment */}
                <div className="pt-3 border-t border-zinc-100">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/70">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-emerald-200/80 flex items-center justify-center shrink-0 shadow-2xs">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-base font-extrabold text-emerald-600 leading-none">100%</span>
                          <span className="text-xs font-bold text-zinc-950">Genuine Parts</span>
                        </div>
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                          Authentic components backed by official manufacturer warranty
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. THE 3 CORE SOLUTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <ScrollReveal direction="up" duration={600} className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
              What We Do
            </span>
            <h2 className="text-3xl font-extrabold text-zinc-950 tracking-tight">
              Our Core Solutions
            </h2>
          </div>
          <p className="text-zinc-500 text-sm max-w-md">
            Simple, reliable, and complete services: Software Solutions, IT Hardware Solutions, and Networking and Security Solutions.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100} duration={650}>
          <PillarGrid />
        </ScrollReveal>
      </section>

      {/* 3. FEATURED SERVICES */}
      {featuredServices.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <ScrollReveal direction="up" duration={600} className="flex items-end justify-between mb-8">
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
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service, idx) => (
              <ScrollReveal
                key={service._id}
                direction="up"
                delay={idx * 80}
                duration={600}
              >
                <ServiceCard service={service} />
              </ScrollReveal>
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
      )}

      {/* 4. FEATURED PRODUCTS & HARDWARE */}
      {featuredProducts.length > 0 && (
        <section className="bg-zinc-50 py-16 border-y border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal direction="up" duration={600} className="flex items-end justify-between mb-8">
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
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, idx) => (
                <ScrollReveal
                  key={product._id}
                  direction="up"
                  delay={idx * 80}
                  duration={600}
                >
                  <ProductCard product={product} />
                </ScrollReveal>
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
      )}

      {/* 5. RECENT PROJECTS & DEPLOYMENTS */}
      {featuredProjects.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <ScrollReveal direction="up" duration={600} className="flex items-end justify-between mb-8">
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
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <ScrollReveal
                key={project._id}
                direction="up"
                delay={idx * 120}
                duration={650}
              >
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* 6. LOCAL PRESENCE & TRUST SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <ScrollReveal direction="up" duration={700}>
          <div className="bg-zinc-900 rounded-3xl text-white p-8 sm:p-12 border border-zinc-800">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-zinc-400 font-bold">
                  Why Digitek Solutions
                </span>
                <h2 className="text-3xl font-extrabold tracking-tight">
                  Your Dedicated IT Infrastructure Partner
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Whether you need urgent laptop motherboard repairs, a secure 16-camera CCTV setup for your facility, or a custom business application, we bring technical transparency, genuine replacement parts, and direct accountability.
                </p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-300">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Dedicated walk-in support center for in-person diagnosis.</span>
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
                  Reach out to our technical team directly. We are ready to assist with quotations, component compatibility, or on-site surveys.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href="tel:+917984348018"
                    className="w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium py-3 rounded-xl transition-all border border-zinc-700"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span>Call +91 79843 48018</span>
                  </a>
                  <Link
                    href="/contact"
                    className="w-full flex items-center justify-center gap-2 bg-white text-zinc-950 hover:bg-zinc-100 text-sm font-semibold py-3 rounded-xl transition-all"
                  >
                    <span>Submit Online Enquiry</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
