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
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
            Dashboard
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Overview of store catalog items, published services, and customer inquiries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/services/new"
            className="inline-flex items-center gap-1.5 bg-white hover:bg-zinc-100 border border-zinc-300/80 text-zinc-700 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-2xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-zinc-500" />
            <span>New Service</span>
          </Link>

          <Link
            href="/dashboard/products/new"
            className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-2xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-zinc-300" />
            <span>New Product</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Services */}
        <Link
          href="/dashboard/services"
          className="bg-white border border-zinc-200/80 rounded-xl p-4 shadow-2xs hover:border-zinc-300 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500">Services</span>
            <div className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-600 group-hover:bg-zinc-200/70 transition-colors">
              <Wrench className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 mt-2">
            {servicesCount}
          </div>
          <div className="text-[11px] text-zinc-400 group-hover:text-zinc-600 inline-flex items-center gap-1 mt-1 font-medium transition-colors">
            <span>Manage services</span>
            <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>

        {/* Products */}
        <Link
          href="/dashboard/products"
          className="bg-white border border-zinc-200/80 rounded-xl p-4 shadow-2xs hover:border-zinc-300 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500">Products</span>
            <div className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-600 group-hover:bg-zinc-200/70 transition-colors">
              <Laptop className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 mt-2">
            {productsCount}
          </div>
          <div className="text-[11px] text-zinc-400 group-hover:text-zinc-600 inline-flex items-center gap-1 mt-1 font-medium transition-colors">
            <span>Manage inventory</span>
            <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>

        {/* Deployments */}
        <Link
          href="/dashboard/projects"
          className="bg-white border border-zinc-200/80 rounded-xl p-4 shadow-2xs hover:border-zinc-300 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500">Deployments</span>
            <div className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-600 group-hover:bg-zinc-200/70 transition-colors">
              <Briefcase className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 mt-2">
            {projectsCount}
          </div>
          <div className="text-[11px] text-zinc-400 group-hover:text-zinc-600 inline-flex items-center gap-1 mt-1 font-medium transition-colors">
            <span>Manage projects</span>
            <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>

        {/* Enquiries */}
        <Link
          href="/dashboard/enquiries"
          className="bg-white border border-zinc-200/80 rounded-xl p-4 shadow-2xs hover:border-zinc-300 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500">Unread Enquiries</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Inbox className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 mt-2 flex items-center gap-2">
            <span>{newEnquiriesCount}</span>
            {newEnquiriesCount > 0 && (
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/80">
                Action required
              </span>
            )}
          </div>
          <div className="text-[11px] text-zinc-400 group-hover:text-zinc-600 inline-flex items-center gap-1 mt-1 font-medium transition-colors">
            <span>View inbox</span>
            <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>
      </div>

      {/* Recent Enquiries Table */}
      <div className="bg-white border border-zinc-200/80 rounded-xl overflow-hidden shadow-2xs">
        <div className="px-5 py-4 border-b border-zinc-200/80 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-zinc-900">
              Recent Customer Inquiries
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Latest submissions received through the website contact forms
            </p>
          </div>
          <Link
            href="/dashboard/enquiries"
            className="text-xs font-semibold text-zinc-700 hover:text-zinc-950 transition-colors"
          >
            View all →
          </Link>
        </div>

        {recentEnquiries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-600">
              <thead className="bg-zinc-50/80 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold border-b border-zinc-200/80">
                <tr>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Phone</th>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/70">
                {recentEnquiries.map((enquiry) => {
                  const replyUrl = generateWhatsAppLink(
                    enquiry.contactPhone,
                    `Hello ${enquiry.customerName}, this is Digitek Solutions Viramgam regarding your enquiry.`
                  );

                  return (
                    <tr key={enquiry._id.toString()} className="hover:bg-zinc-50/70 transition-colors">
                      <td className="px-5 py-3.5 font-medium text-zinc-900">
                        {enquiry.customerName}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-[11px] text-zinc-600">
                        {enquiry.contactPhone}
                      </td>
                      <td className="px-5 py-3.5 text-zinc-600 capitalize">
                        {enquiry.subjectCategory.toLowerCase().replace('_', ' ')}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                            enquiry.status === 'NEW'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                              : 'bg-zinc-100 text-zinc-600 border border-zinc-200/80'
                          }`}
                        >
                          {enquiry.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-zinc-400">
                        {enquiry.createdAt ? new Date(enquiry.createdAt).toLocaleDateString() : '—'}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <a
                          href={replyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 bg-[#25D366] hover:bg-[#20ba5a] text-white text-[11px] font-medium px-2.5 py-1 rounded-md shadow-2xs transition-colors"
                        >
                          <MessageCircle className="w-3 h-3 fill-white" />
                          <span>WhatsApp</span>
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-xs text-zinc-500">
            No customer inquiries received yet.
          </div>
        )}
      </div>
    </div>
  );
}
