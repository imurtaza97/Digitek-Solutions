'use client';

import React, { useState } from 'react';
import { Download, Database, CheckCircle2, ShieldCheck } from 'lucide-react';
import { adminApiUrl } from '@/lib/utils';

export default function BackupAdminPage() {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    setDownloaded(false);

    try {
      window.location.href = adminApiUrl('/api/admin/backup');
      setDownloaded(true);
    } catch (e) {
      console.error(e);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-zinc-950">
          Database Backup & Offline Redundancy
        </h1>
        <p className="text-xs text-zinc-500 mt-1">
          Zero-cost disaster recovery: Export all MongoDB Atlas collections into a timestamped JSON file
        </p>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl p-8 shadow-xs space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-zinc-950 text-white flex items-center justify-center shrink-0">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-zinc-950">
              One-Click Offline Backup Archive
            </h2>
            <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
              This utility queries your cloud MongoDB Atlas database and packages all services, hardware catalogue items, completed projects, unified categories, customer enquiries, and business settings into a single structured JSON archive.
            </p>
          </div>
        </div>

        <div className="border-t border-zinc-200 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 block">
              Redundancy Target
            </span>
            <span className="text-sm font-mono text-zinc-800">
              digitek_backup_{new Date().toISOString().slice(0, 10)}.json
            </span>
          </div>

          <button
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-sm transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download Complete Backup (.json)</span>
          </button>
        </div>

        {downloaded && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>
              Backup file generated and downloaded to your local computer!
            </span>
          </div>
        )}

        <div className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2 text-xs text-zinc-600">
          <div className="flex items-center gap-2 font-semibold text-zinc-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Best Practices for Digitek Solutions Office PC</span>
          </div>
          <p>
            It is recommended to download a local backup once a week or whenever major catalog price changes are made. Keep a copy in your office PC documents folder or an external USB pen drive for offline redundancy.
          </p>
        </div>
      </div>
    </div>
  );
}
