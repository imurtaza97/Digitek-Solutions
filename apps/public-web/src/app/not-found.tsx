import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
      <h1 className="text-5xl font-extrabold text-zinc-950">404</h1>
      <h2 className="text-2xl font-bold text-zinc-900">Page Not Found</h2>
      <p className="text-base text-zinc-600 max-w-md mx-auto">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="pt-4">
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-zinc-950 text-white text-sm font-medium px-6 py-3 rounded-xl hover:bg-zinc-800 transition-colors"
        >
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}
