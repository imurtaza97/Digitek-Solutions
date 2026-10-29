import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Cpu,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import { generateWhatsAppLink } from '@digitek/shared';

export function Footer() {
  const whatsappUrl = generateWhatsAppLink(
    '919825012345',
    'Hello Digitek Solutions, I would like to enquire about your services in Viramgam.'
  );

  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      {/* Top CTA Banner */}
      <div className="border-b border-zinc-800 bg-zinc-900/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Need Reliable IT Support or CCTV in Viramgam?
            </h3>
            <p className="text-zinc-400 text-sm mt-1 max-w-xl">
              Get rapid on-site assistance, genuine computer components, and professional security installations backed by warranty.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-3 rounded-lg font-medium text-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-3 rounded-lg font-medium text-sm transition-all border border-zinc-700"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-zinc-950 font-bold text-xl">
                <Cpu className="w-6 h-6 text-zinc-950" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white block leading-tight">
                  DIGITEK
                </span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold block">
                  SOLUTIONS • VIRAMGAM
                </span>
              </div>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Your trusted partner for computer hardware sales, motherboard repairs, enterprise networking, custom software engineering, and HD CCTV surveillance systems.
            </p>
            <div className="space-y-2 text-sm text-zinc-400 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                <span>Station Road, Near Bus Stand, Viramgam, Gujarat 382150</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                <a href="tel:+919825012345" className="hover:text-white transition-colors">
                  +91 98250 12345
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                <a href="mailto:info@digiteksolutions.in" className="hover:text-white transition-colors">
                  info@digiteksolutions.in
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-zinc-400 shrink-0" />
                <span>Mon - Sat: 9:30 AM – 8:30 PM (Sunday Closed)</span>
              </div>
            </div>
          </div>

          {/* Column 2: 4 Core Pillars */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">
              Core Pillars
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/services?pillar=SOFTWARE_DIGITAL" className="hover:text-white transition-colors">
                  Software & Digital
                </Link>
              </li>
              <li>
                <Link href="/services?pillar=IT_INFRASTRUCTURE" className="hover:text-white transition-colors">
                  IT Infrastructure & AMC
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Computer Sales & Hardware
                </Link>
              </li>
              <li>
                <Link href="/services?pillar=SECURITY_CCTV" className="hover:text-white transition-colors">
                  Security & CCTV
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Products */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">
              Hardware
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/products?category=laptops" className="hover:text-white transition-colors">
                  Business Laptops
                </Link>
              </li>
              <li>
                <Link href="/products?category=desktop-computers" className="hover:text-white transition-colors">
                  Custom Workstation PCs
                </Link>
              </li>
              <li>
                <Link href="/products?category=cctv-equipment-accessories" className="hover:text-white transition-colors">
                  Hikvision CCTV Kits
                </Link>
              </li>
              <li>
                <Link href="/products?category=storage-components" className="hover:text-white transition-colors">
                  Fast SSDs & RAM
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Digitek
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Completed Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Enquiries
                </Link>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Viramgam+Gujarat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} Digitek Solutions. All rights reserved. Station Road, Viramgam, Gujarat.
          </p>
          <div className="flex items-center gap-6">
            <span>Precision IT Engineering</span>
            <span>•</span>
            <span>Local Reliability</span>
            <span>•</span>
            <span>Fast AMC Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
