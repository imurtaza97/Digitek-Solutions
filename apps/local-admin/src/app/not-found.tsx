import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-100 p-4">
      <div className="bg-white border border-zinc-200 rounded-2xl p-8 max-w-md w-full text-center space-y-4 shadow-sm">
        <h2 className="text-4xl font-extrabold text-zinc-950">404</h2>
        <h3 className="text-lg font-bold text-zinc-900">Page Not Found</h3>
        <p className="text-sm text-zinc-500">
          The requested administrative page does not exist.
        </p>
        <div className="pt-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center bg-zinc-950 text-white text-xs font-semibold px-4 py-2.5 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
