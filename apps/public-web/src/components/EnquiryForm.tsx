'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, MessageCircle } from 'lucide-react';
import { EnquiryCategory, generateWhatsAppLink } from '@digitek/shared';

interface EnquiryFormProps {
  initialSubject?: EnquiryCategory;
  referenceItem?: {
    itemType: 'SERVICE' | 'PRODUCT' | 'PROJECT';
    itemName: string;
    itemSkuOrSlug: string;
  };
}

export function EnquiryForm({
  initialSubject = 'GENERAL',
  referenceItem,
}: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    contactPhone: '',
    contactEmail: '',
    subjectCategory: initialSubject,
    message: referenceItem
      ? `Hi, I am interested in ${referenceItem.itemName} (${referenceItem.itemSkuOrSlug}). Please provide more information.`
      : '',
    _gotcha: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const whatsappUrl = generateWhatsAppLink(
    '919825012345',
    formData.message || 'Hello Digitek Solutions, I would like to make an enquiry.'
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          referenceItem,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry. Please try again.');
      }

      setStatus('success');
      setFormData({
        customerName: '',
        contactPhone: '',
        contactEmail: '',
        subjectCategory: initialSubject,
        message: '',
        _gotcha: '',
      });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'An unexpected error occurred.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-sm">
      {status === 'success' ? (
        <div className="text-center py-8 space-y-4">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-zinc-950">
            Enquiry Received Successfully!
          </h3>
          <p className="text-zinc-600 text-sm max-w-md mx-auto">
            Thank you for reaching out to Digitek Solutions. Our Viramgam team will contact you shortly during business hours.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setStatus('idle')}
              className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 underline"
            >
              Send Another Enquiry
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white text-xs font-medium px-4 py-2 rounded-lg"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>Instant Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {referenceItem && (
            <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-xs text-zinc-600 flex items-center justify-between">
              <span>
                Enquiring about:{' '}
                <strong className="text-zinc-950">
                  {referenceItem.itemName}
                </strong>
              </span>
              <span className="font-mono text-zinc-400">
                {referenceItem.itemSkuOrSlug}
              </span>
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center gap-2.5 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Honeypot field for spam prevention */}
          <input
            type="text"
            name="_gotcha"
            value={formData._gotcha}
            onChange={(e) =>
              setFormData({ ...formData, _gotcha: e.target.value })
            }
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Your Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.customerName}
                onChange={(e) =>
                  setFormData({ ...formData, customerName: e.target.value })
                }
                placeholder="e.g. Ramesh Patel"
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Phone Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.contactPhone}
                onChange={(e) =>
                  setFormData({ ...formData, contactPhone: e.target.value })
                }
                placeholder="e.g. 98250 12345"
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={formData.contactEmail}
                onChange={(e) =>
                  setFormData({ ...formData, contactEmail: e.target.value })
                }
                placeholder="ramesh@example.com"
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Subject Category
              </label>
              <select
                value={formData.subjectCategory}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    subjectCategory: e.target.value as EnquiryCategory,
                  })
                }
                className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
              >
                <option value="GENERAL">General Enquiry</option>
                <option value="SERVICE_ENQUIRY">Computer Repair & IT Support</option>
                <option value="PRODUCT_ENQUIRY">Hardware & Laptop Sales</option>
                <option value="CCTV_SURVEILLANCE">CCTV Security & Cameras</option>
                <option value="PROJECT_SIMILAR">Custom Software / Web Development</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Message / Requirements <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Describe your requirement, issue, or the product you are looking for..."
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all resize-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-[11px] text-zinc-500">
              🔒 We respect your privacy. No spam.
            </span>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 rounded-lg shadow-sm transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Enquiry</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
