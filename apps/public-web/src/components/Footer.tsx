import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { generateWhatsAppLink } from '@digitek/shared';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/digiteksolutions',
    icon: Instagram,
    hoverClass: 'hover:text-pink-400 hover:border-pink-500/40 hover:bg-pink-500/10',
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/digiteksolutions',
    icon: Facebook,
    hoverClass: 'hover:text-blue-400 hover:border-blue-500/40 hover:bg-blue-500/10',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/digitek-solutions',
    icon: Linkedin,
    hoverClass: 'hover:text-sky-400 hover:border-sky-500/40 hover:bg-sky-500/10',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@digiteksolutions',
    icon: Youtube,
    hoverClass: 'hover:text-red-400 hover:border-red-500/40 hover:bg-red-500/10',
  },
  {
    name: 'WhatsApp',
    href: generateWhatsAppLink('917984348018', 'Hello Digitek Solutions, I would like to connect with your team.'),
    icon: WhatsAppIcon,
    hoverClass: 'hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/10',
  },
];

export function Footer() {
  const whatsappUrl = generateWhatsAppLink(
    '917984348018',
    'Hello Digitek Solutions, I would like to enquire about your services.'
  );

  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      {/* Top CTA Banner */}
      <div className="border-b border-zinc-800 bg-zinc-900/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Need Reliable IT Support or CCTV Solutions?
            </h3>
            <p className="text-zinc-400 text-sm mt-1 max-w-xl">
              Get rapid on-site assistance, genuine computer components, and professional security installations backed by warranty.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+917984348018"
              className="inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-3 rounded-lg font-medium text-sm transition-all border border-zinc-700"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Call +91 79843 48018</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-zinc-950 hover:bg-zinc-100 px-5 py-3 rounded-lg font-semibold text-sm transition-all shadow-sm"
            >
              <span>Contact Details</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-600" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <h1 className="flex items-end cursor-pointer">
              <Link href="/" className="flex items-end">
                <span className="text-3xl sm:text-4xl font-bold font-iceland tracking-wide whitespace-nowrap text-white">
                  DigiTek
                </span>
                <span className="text-sm sm:text-base lowercase pb-0.5 font-iceland tracking-wider text-gray-400">
                  .solutions
                </span>
              </Link>
            </h1>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Your trusted partner for computer hardware sales, motherboard repairs, enterprise networking, custom software engineering, and HD CCTV surveillance systems.
            </p>
            <div className="space-y-2 text-sm text-zinc-400 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                <span>Viramgam, Gujarat 382150</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                <a href="tel:+917984348018" className="hover:text-white transition-colors">
                  +91 79843 48018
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
                <span>Mon - Sat: 9:00 AM – 8:00 PM (Sunday Closed)</span>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-3">
              <span className="text-xs font-semibold tracking-wider uppercase text-zinc-400 block mb-3">
                Connect With Us
              </span>
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      className={`w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 flex items-center justify-center transition-all ${item.hoverClass}`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">
              Our Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/services?pillar=SOFTWARE_DIGITAL" className="hover:text-white transition-colors">
                  Software Solutions
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  IT Hardware Solutions
                </Link>
              </li>
              <li>
                <Link href="/services?pillar=SECURITY_CCTV" className="hover:text-white transition-colors">
                  Networking and Security Solutions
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
                  CCTV Surveillance Kits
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
            © {new Date().getFullYear()} Digitek Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-zinc-400">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
