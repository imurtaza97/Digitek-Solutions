'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { EnquiryCategory, generateWhatsAppLink } from '@digitek/shared';

interface EnquiryFormProps {
  initialSubject?: EnquiryCategory;
  referenceItem?: {
    itemType: 'SERVICE' | 'PRODUCT' | 'PROJECT';
    itemName: string;
    itemSkuOrSlug: string;
  };
  compact?: boolean;
  hideCardWrapper?: boolean;
  className?: string;
}

export function EnquiryForm({
  initialSubject = 'GENERAL',
  referenceItem,
  compact = false,
  hideCardWrapper = false,
  className = '',
}: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    contactPhone: '',
    contactEmail: '',
    subjectCategory: initialSubject,
    message: referenceItem
      ? `Hi, I am interested in ${referenceItem.itemName}. Please provide more information.`
      : '',
    _gotcha: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const whatsappUrl = generateWhatsAppLink(
    '917984348018',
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

  const containerClasses = hideCardWrapper
    ? className
    : className || 'bg-white border border-zinc-200 rounded-2xl p-5 sm:p-6 shadow-xs';

  return (
    <div className={containerClasses}>
      {status === 'success' ? (
        <div className="text-center py-6 space-y-3">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="text-base font-bold text-zinc-950">
            Enquiry Sent Successfully!
          </h4>
          <p className="text-zinc-600 text-xs max-w-xs mx-auto leading-relaxed">
            Thank you for reaching out. Our team will contact you shortly during business hours.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>Instant WhatsApp Follow-up</span>
            </a>
            <button
              onClick={() => setStatus('idle')}
              className="text-xs font-medium text-zinc-500 hover:text-zinc-950 underline pt-1"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {referenceItem && (
            <div className="bg-zinc-50 border border-zinc-200/80 rounded-xl p-3 text-xs">
              <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider block">
                Enquiring About
              </span>
              <span className="font-semibold text-zinc-900 block truncate mt-0.5">
                {referenceItem.itemName}
              </span>
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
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

          {/* Compact vs Full Form Layout */}
          {compact ? (
            /* COMPACT MODE: 1 Column, perfect fit for sidebars & cards */
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Your Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={(e) =>
                    setFormData({ ...formData, customerName: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Phone Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={formData.contactPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, contactPhone: e.target.value })
                  }
                  placeholder="Enter your number"
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Email Address <span className="text-zinc-400 text-[10px] font-normal">(Optional)</span>
                </label>
                <input
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) =>
                    setFormData({ ...formData, contactEmail: e.target.value })
                  }
                  placeholder="Enter your email"
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
                />
              </div>

              {/* Only show category selector if not tied to a specific item */}
              {!referenceItem && (
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Enquiry Type
                  </label>
                  <select
                    value={formData.subjectCategory}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        subjectCategory: e.target.value as EnquiryCategory,
                      })
                    }
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
                  >
                    <option value="GENERAL">General Enquiry</option>
                    <option value="SERVICE_ENQUIRY">Services & Project Solutions</option>
                    <option value="PRODUCT_ENQUIRY">Hardware & Laptop Sales</option>
                    <option value="CCTV_SURVEILLANCE">CCTV Security & Cameras</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Message / Details <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Enter your message"
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all resize-none"
                />
              </div>
            </div>
          ) : (
            /* FULL MODE: 2 Column for standalone pages (like /contact) */
            <div className="space-y-4">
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
                    placeholder="Enter your name"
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
                    placeholder="Enter your number"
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
                    placeholder="Enter your email"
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
                    <option value="SERVICE_ENQUIRY">Services & Project Solutions</option>
                    <option value="PRODUCT_ENQUIRY">Hardware & Laptop Sales</option>
                    <option value="CCTV_SURVEILLANCE">CCTV Security & Cameras</option>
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
                  placeholder="Enter your message"
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all resize-none"
                />
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-col gap-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 disabled:opacity-50 text-white text-xs font-semibold py-3 px-4 rounded-xl shadow-xs transition-all active:scale-[0.99]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Enquiry</span>
                </>
              )}
            </button>
            <span className="text-[10px] text-zinc-400 text-center">
              🔒 We respect your privacy. Quick response.
            </span>
          </div>
        </form>
      )}
    </div>
  );
}

export default EnquiryForm;
