import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import {
  ShieldCheck,
  CheckCircle2,
  Users,
  MapPin,
  Clock,
  Phone,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { getBusinessSettings } from '@/lib/data';
import { PillarGrid } from '@/components/PillarGrid';
import { generateWhatsAppLink } from '@digitek/shared';

export const metadata: Metadata = {
  title: 'About Digitek Solutions | IT & CCTV Specialists in Viramgam',
  description:
    'Learn about Digitek Solutions, our mission, technical capabilities, and our commitment to providing top-tier computer sales, repair, and CCTV surveillance in Viramgam, Gujarat.',
};

export const revalidate = 60;

export default async function AboutPage() {
  const settings = await getBusinessSettings();

  const whatsappUrl = generateWhatsAppLink(
    settings.whatsappNumber || '919825012345',
    'Hello Digitek Solutions, I would like to know more about your company.'
  );

  return (
    <div className="flex flex-col gap-16 py-12">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block">
            About Our Business
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 tracking-tight">
            Building Trusted IT Infrastructure & Security in Viramgam.
          </h1>
          <p className="text-lg text-zinc-600 leading-relaxed">
            {settings.aboutUsContent}
          </p>
        </div>
      </section>

      {/* 2. Mission & Values Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-zinc-950 text-white flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-zinc-950">Our Mission</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {settings.missionStatement}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-zinc-950 text-white flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-zinc-950">
              Genuine & Certified Parts
            </h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              We never compromise on hardware quality. All laptops, desktop parts, SSDs, and CCTV cameras are backed by official OEM manufacturer warranties and our on-site guarantee.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-zinc-950 text-white flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-zinc-950">
              Local Accountability
            </h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              With our physical repair and hardware facility in Viramgam, our technicians are always a phone call or a store visit away for immediate support and AMC maintenance.
            </p>
          </div>
        </div>
      </section>

      {/* 3. 4 Pillars Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
            Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
            Our Core Domains
          </h2>
        </div>
        <PillarGrid />
      </section>

      {/* 4. Local Presence / Viramgam Office info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-zinc-950 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-bold">
              Visit Our Store in Viramgam
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Drop by for in-person hardware consultation, laptop drop-off servicing, CCTV demonstration, or to discuss customized digital solutions.
            </p>
            <div className="pt-2 space-y-2 text-xs text-zinc-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Station Road, Near Bus Stand, Viramgam, Gujarat 382150</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Monday – Saturday: 9:30 AM – 8:30 PM (Sunday Closed)</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 98250 12345</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3.5 rounded-xl font-medium text-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>WhatsApp Chat</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3.5 rounded-xl font-medium text-sm transition-all border border-zinc-700"
            >
              <span>Contact Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
