import React from 'react';
import { Metadata } from 'next';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { getBusinessSettings } from '@/lib/data';
import { EnquiryForm } from '@/components/EnquiryForm';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { generateWhatsAppLink } from '@digitek/shared';

export const metadata: Metadata = {
  title: 'Contact Digitek Solutions | Store & Support',
  description:
    'Get in touch with Digitek Solutions. Visit our store, call our technicians, or send an enquiry for IT repairs, hardware purchase, or CCTV installation.',
};

export const revalidate = 60;

export default async function ContactPage() {
  const settings = await getBusinessSettings();

  const whatsappUrl = generateWhatsAppLink(
    settings.whatsappNumber || '917984348018',
    'Hello Digitek Solutions, I have an enquiry regarding your products/services.'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
          Get in Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
          Contact Digitek Solutions
        </h1>
        <p className="text-zinc-600 text-base mt-2">
          Visit our store for immediate diagnosis, call our technical helpdesk, or submit an online enquiry below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Col: Interactive Enquiry Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-zinc-950">
              Send an Online Message or Service Request
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Fill in your contact details and message. We will review and respond promptly.
            </p>
          </div>
          <EnquiryForm initialSubject="GENERAL" />
        </div>

        {/* Right Col: Contact Information (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="text-lg font-bold text-zinc-950">Store & Office</h2>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-zinc-950 block">Address</span>
                  <p className="text-zinc-600 mt-0.5">
                    {settings.address?.street || 'Station Road, Near Bus Stand'},{' '}
                    {settings.address?.city || 'Viramgam'},{' '}
                    {settings.address?.state || 'Gujarat'} {settings.address?.postalCode || '382150'}
                  </p>
                  <a
                    href="https://maps.google.com/?q=Viramgam+Gujarat"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 hover:text-zinc-700 underline mt-1.5"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-zinc-950 block">Phone Support</span>
                  <a
                    href={`tel:${settings.phonePrimary || '+917984348018'}`}
                    className="text-zinc-600 hover:text-zinc-950 transition-colors mt-0.5 block"
                  >
                    {settings.phonePrimary || '+91 79843 48018'}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#25D366] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <span className="font-semibold text-zinc-950 block">Instant WhatsApp</span>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-medium hover:underline mt-0.5 block"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-zinc-950 block">Email Address</span>
                  <a
                    href={`mailto:${settings.emailPrimary || 'info@digiteksolutions.in'}`}
                    className="text-zinc-600 hover:text-zinc-950 transition-colors mt-0.5 block"
                  >
                    {settings.emailPrimary || 'info@digiteksolutions.in'}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-zinc-950 block">Working Hours</span>
                  <p className="text-zinc-600 mt-0.5">
                    {settings.businessHours || 'Monday – Saturday: 9:00 AM – 8:00 PM (Sunday Closed)'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Google Maps Section Matching Container Width */}
      <div className="mt-16 pt-8 border-t border-zinc-200 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold block mb-1">
              Location & Directions
            </span>
            <h2 className="text-2xl font-bold text-zinc-950 tracking-tight">
              Visit Our Store & Service Center
            </h2>
            <p className="text-zinc-600 text-sm mt-1">
              Conveniently located at {settings.address?.street || 'Station Road, Near Bus Stand'}, {settings.address?.city || 'Viramgam'}, {settings.address?.state || 'Gujarat'}.
            </p>
          </div>
          <div>
            <a
              href="https://maps.google.com/?q=Viramgam+Gujarat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition-colors shadow-xs"
            >
              <span>Get Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="h-96 sm:h-[450px] w-full rounded-2xl overflow-hidden border border-zinc-200 shadow-sm bg-zinc-100">
          <iframe
            title="Digitek Solutions Viramgam Location"
            src={
              settings.address?.googleMapsEmbedUrl ||
              'https://maps.google.com/maps?q=Viramgam%20Gujarat&t=&z=14&ie=UTF8&iwloc=&output=embed'
            }
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* Floating WhatsApp Action Button on Bottom Right */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp Chat"
        className="fixed bottom-6 right-6 z-40 group inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-hidden"
      >
        <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        <span className="hidden sm:inline font-semibold text-xs sm:text-sm tracking-wide">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
