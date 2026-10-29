import React from 'react';
import Link from 'next/link';
import {
  Wrench,
  Laptop,
  Briefcase,
  Inbox,
  Plus,
  ArrowRight,
  MessageCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  connectToDatabase,
  ServiceModel,
  ProductModel,
  ProjectModel,
  EnquiryModel,
} from '@digitek/database';
import { generateWhatsAppLink } from '@digitek/shared';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  await connectToDatabase();

  const [
    servicesCount,
    productsCount,
    projectsCount,
    newEnquiriesCount,
    recentEnquiries,
  ] = await Promise.all([
    ServiceModel.countDocuments(),
    ProductModel.countDocuments(),
    ProjectModel.countDocuments(),
    EnquiryModel.countDocuments({ status: 'NEW' }),
    EnquiryModel.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  return (
    <div className="space-y-8">
      {/* Page Title & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
            Administrative Control Center
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Real-time management for Digitek Solutions public catalog, services, and enquiries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/services/new"
            className="inline-flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Service</span>
          </Link>

          <Link
            href="/dashboard/products/new"
            className="inline-flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Product</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Services Listed
            </span>
            <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-700">
              <Wrench className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold text-zinc-950 mt-3">
            {servicesCount}
          </div>
          <Link
            href="/dashboard/services"
            className="text-xs text-zinc-500 hover:text-zinc-950 inline-flex items-center gap-1 mt-2 font-medium"
          >
            <span>Manage services</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Hardware Products
            </span>
            <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-700">
              <Laptop className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold text-zinc-950 mt-3">
            {productsCount}
          </div>
          <Link
            href="/dashboard/products"
            className="text-xs text-zinc-500 hover:text-zinc-950 inline-flex items-center gap-1 mt-2 font-medium"
          >
            <span>Manage inventory</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Field Deployments
            </span>
            <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-700">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold text-zinc-950 mt-3">
            {projectsCount}
          </div>
          <Link
            href="/dashboard/projects"
            className="text-xs text-zinc-500 hover:text-zinc-950 inline-flex items-center gap-1 mt-2 font-medium"
          >
            <span>Manage case studies</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Unread Enquiries
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold text-zinc-950 mt-3 flex items-baseline gap-2">
            <span>{newEnquiriesCount}</span>
            {newEnquiriesCount > 0 && (
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Action required
              </span>
            )}
          </div>
          <Link
            href="/dashboard/enquiries"
            className="text-xs text-zinc-500 hover:text-zinc-950 inline-flex items-center gap-1 mt-2 font-medium"
          >
            <span>View enquiry inbox</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Recent Enquiries Table */}
      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-5 border-b border-zinc-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-zinc-950">
              Recent Customer Enquiries
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Customer inquiries submitted via the public website
            </p>
          </div>
          <Link
            href="/dashboard/enquiries"
            className="text-xs font-semibold text-zinc-900 hover:underline"
          >
            View all
          </Link>
        </div>

        {recentEnquiries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-600">
              <thead className="bg-zinc-50 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold border-b border-zinc-200">
                <tr>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Phone</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3 text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {recentEnquiries.map((enquiry) => {
                  const replyUrl = generateWhatsAppLink(
                    enquiry.contactPhone,
                    `Hello ${enquiry.customerName}, this is Digitek Solutions Viramgam regarding your enquiry.`
                  );

                  return (
                    <tr key={enquiry._id.toString()} className="hover:bg-zinc-50/70">
                      <td className="px-5 py-3.5 font-medium text-zinc-950">
                        {enquiry.customerName}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs">
                        {enquiry.contactPhone}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-zinc-600">
                        {enquiry.subjectCategory.replace('_', ' ')}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                            enquiry.status === 'NEW'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-zinc-100 text-zinc-600'
                          }`}
                        >
                          {enquiry.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-zinc-400">
                        {enquiry.createdAt ? new Date(enquiry.createdAt).toLocaleDateString() : '—'}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <a
                          href={replyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 bg-[#25D366] text-white text-xs font-medium px-2.5 py-1 rounded-md"
                        >
                          <MessageCircle className="w-3 h-3 fill-white" />
                          <span>Reply</span>
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-sm text-zinc-500">
            No customer enquiries received yet.
          </div>
        )}
      </div>
    </div>
  );
}
