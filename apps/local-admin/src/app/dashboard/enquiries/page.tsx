'use client';

import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Phone,
  Mail,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { IEnquiry, generateWhatsAppLink } from '@digitek/shared';
import { adminApiUrl } from '@/lib/utils';

export default function EnquiriesAdminPage() {
  const [enquiries, setEnquiries] = useState<IEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('ALL');

  async function loadEnquiries() {
    try {
      const res = await fetch(adminApiUrl('/api/admin/enquiries'));
      const data = await res.json();
      setEnquiries(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEnquiries();
  }, []);

  async function handleStatusChange(id: string, newStatus: string) {
    try {
      await fetch(adminApiUrl('/api/admin/enquiries'), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      setEnquiries((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, status: newStatus as IEnquiry['status'] }
            : item
        )
      );
    } catch (e) {
      console.error(e);
    }
  }

  const filteredEnquiries = enquiries.filter((e) => {
    if (filter === 'ALL') return true;
    return e.status === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-zinc-950">
            Customer Enquiries Inbox
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Incoming inquiries from the public website contact form and service/product pages
          </p>
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-1.5 bg-zinc-200/70 p-1 rounded-xl">
          {['ALL', 'NEW', 'CONTACTED', 'CLOSED'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === tab
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-32 bg-white rounded-2xl border border-zinc-200 animate-pulse"
            />
          ))}
        </div>
      ) : filteredEnquiries.length > 0 ? (
        <div className="space-y-4">
          {filteredEnquiries.map((enquiry) => {
            const replyMsg = `Hello ${enquiry.customerName}, this is Digitek Solutions Viramgam regarding your enquiry.`;
            const whatsappUrl = generateWhatsAppLink(
              enquiry.contactPhone,
              replyMsg
            );

            return (
              <div
                key={enquiry._id}
                className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-bold text-base text-zinc-950">
                        {enquiry.customerName}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          enquiry.status === 'NEW'
                            ? 'bg-emerald-100 text-emerald-800'
                            : enquiry.status === 'CONTACTED'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        {enquiry.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
                      <a
                        href={`tel:${enquiry.contactPhone}`}
                        className="flex items-center gap-1 font-mono text-zinc-800 hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{enquiry.contactPhone}</span>
                      </a>

                      {enquiry.contactEmail && (
                        <a
                          href={`mailto:${enquiry.contactEmail}`}
                          className="flex items-center gap-1 text-zinc-600 hover:underline"
                        >
                          <Mail className="w-3.5 h-3.5 text-zinc-400" />
                          <span>{enquiry.contactEmail}</span>
                        </a>
                      )}

                      <div className="flex items-center gap-1 text-zinc-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                          {new Date(enquiry.createdAt || '').toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions & WhatsApp Reply */}
                  <div className="flex items-center gap-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-medium px-3.5 py-2 rounded-lg transition-all"
                    >
                      <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                      <span>WhatsApp Reply</span>
                    </a>
                  </div>
                </div>

                {/* Reference Item Box */}
                {enquiry.referenceItem?.itemName && (
                  <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-600 flex items-center justify-between">
                    <span>
                      Interested in:{' '}
                      <strong className="text-zinc-950">
                        {enquiry.referenceItem.itemName}
                      </strong>
                    </span>
                    <span className="font-mono text-zinc-400">
                      {enquiry.referenceItem.itemSkuOrSlug}
                    </span>
                  </div>
                )}

                {/* Message Body */}
                <div className="bg-zinc-50/70 p-4 rounded-xl text-sm text-zinc-800 leading-relaxed whitespace-pre-line border border-zinc-100">
                  {enquiry.message}
                </div>

                {/* Status Switcher Footer */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 text-xs">
                  <span className="text-zinc-400">Change Status:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        handleStatusChange(enquiry._id!, 'CONTACTED')
                      }
                      className="px-2.5 py-1 rounded bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium"
                    >
                      Mark Contacted
                    </button>
                    <button
                      onClick={() => handleStatusChange(enquiry._id!, 'CLOSED')}
                      className="px-2.5 py-1 rounded bg-zinc-100 text-zinc-700 hover:bg-zinc-200 font-medium"
                    >
                      Mark Closed
                    </button>
                    <button
                      onClick={() => handleStatusChange(enquiry._id!, 'SPAM')}
                      className="px-2.5 py-1 rounded bg-rose-50 text-rose-700 hover:bg-rose-100 font-medium"
                    >
                      Mark Spam
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-zinc-200 rounded-2xl p-12 text-center text-zinc-500">
          No enquiries matching &quot;{filter}&quot; status.
        </div>
      )}
    </div>
  );
}
