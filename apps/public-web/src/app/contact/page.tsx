import React from 'react';
import { Metadata } from 'next';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { getBusinessSettings } from '@/lib/data';
import { EnquiryForm } from '@/components/EnquiryForm';
import { generateWhatsAppLink } from '@digitek/shared';

export const metadata: Metadata = {
  title: 'Contact Digitek Solutions | Viramgam Store & Support',
  description:
    'Get in touch with Digitek Solutions in Viramgam. Visit our store on Station Road, call our technicians, or send an enquiry for IT repairs, hardware purchase, or CCTV installation.',
};

export const revalidate = 60;

export default async function ContactPage() {
  const settings = await getBusinessSettings();

  const whatsappUrl = generateWhatsAppLink(
    settings.whatsappNumber || '919825012345',
    'Hello Digitek Solutions, I have an enquiry regarding your products/services in Viramgam.'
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
          We are located on Station Road, Viramgam. Visit our store for immediate diagnosis, call our technical helpdesk, or submit an online enquiry below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Col: Contact Information & Google Maps (5 cols) */}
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
                    href={`tel:${settings.phonePrimary || '+919825012345'}`}
                    className="text-zinc-600 hover:text-zinc-950 transition-colors mt-0.5 block"
                  >
                    {settings.phonePrimary || '+91 98250 12345'}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#25D366] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <MessageCircle className="w-4 h-4 fill-white" />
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
                    {settings.businessHours || 'Monday – Saturday: 9:30 AM – 8:30 PM (Sunday Closed)'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Embed iframe */}
          <div className="h-64 w-full rounded-2xl overflow-hidden border border-zinc-200 shadow-sm">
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

        {/* Right Col: Interactive Enquiry Form (7 cols) */}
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
      </div>
    </div>
  );
}
