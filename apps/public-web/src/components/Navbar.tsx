'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Phone,
  Clock,
  Menu,
  X,
  ChevronRight,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
} from 'lucide-react';

const TOP_SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/digiteksolutions',
    icon: Instagram,
    hoverClass: 'hover:text-pink-400',
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/digiteksolutions',
    icon: Facebook,
    hoverClass: 'hover:text-blue-400',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/digitek-solutions',
    icon: Linkedin,
    hoverClass: 'hover:text-sky-400',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@digiteksolutions',
    icon: Youtube,
    hoverClass: 'hover:text-red-400',
  },
];

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-zinc-200">
      {/* Top utility bar */}
      <div className="hidden md:block bg-zinc-950 text-zinc-300 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-4">
                <a
                  href="tel:+917984348018"
                  className="flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>+91 79843 48018</span>
                </a>
              </div>
            </div>

            <span className="text-zinc-700">|</span>

            <span className="flex items-center gap-1.5 text-zinc-400">
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              Mon - Sat: 9:00 AM - 8:00 PM
            </span>
          </div>


          <div className="flex items-center gap-2.5">
            {TOP_SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className={`text-zinc-400 transition-colors ${item.hoverClass}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              );
            })}
          </div>

        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <h1 className="flex items-end cursor-pointer">
            <Link href="/" className="flex items-end">
              <span className="text-3xl sm:text-4xl font-bold font-iceland tracking-wide whitespace-nowrap text-zinc-950">
                DigiTek
              </span>
              <span className="text-sm sm:text-base lowercase pb-0.5 font-iceland tracking-wider text-zinc-500">
                .solutions
              </span>
            </Link>
          </h1>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
                    ? 'bg-zinc-100 text-zinc-950 font-semibold'
                    : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-4 pt-3 pb-6 space-y-2">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium ${isActive
                  ? 'bg-zinc-900 text-white'
                  : 'text-zinc-700 hover:bg-zinc-100'
                  }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
