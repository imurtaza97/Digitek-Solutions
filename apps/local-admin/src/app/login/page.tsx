'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Lock,
  User,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Eye,
  EyeOff,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';
import { TechGridBackground } from '@/components/TechGridBackground';
import { adminApiUrl, publicSiteUrl } from '@/lib/utils';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(adminApiUrl('/api/auth/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 sm:p-6 bg-white overflow-hidden selection:bg-zinc-900 selection:text-white">
      {/* Precision Tech Dot-Grid Background matching Public Web exactly */}
      <TechGridBackground />

      {/* Main Login Card */}
      <div className="w-full max-w-md relative z-10">
        <div className="bg-white/95 backdrop-blur-xl border border-zinc-200/90 rounded-3xl shadow-2xl shadow-zinc-950/10 p-7 sm:p-9 transition-all">
          {/* Brand Logo Header */}
          <div className="text-center mb-7">
            <Link href="/" className="inline-flex items-end justify-center group">
              <span className="text-4xl sm:text-5xl font-bold font-iceland tracking-wide whitespace-nowrap text-zinc-950 group-hover:text-zinc-800 transition-colors">
                DigiTek
              </span>
              <span className="text-base sm:text-lg lowercase pb-1 font-iceland tracking-wider text-zinc-500">
                .solutions
              </span>
            </Link>

            {/* Portal Badge */}
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-semibold bg-zinc-100 text-zinc-700 border border-zinc-200/80 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Admin Console
              </span>
            </div>

            <p className="text-xs text-zinc-500 mt-3 leading-relaxed max-w-xs mx-auto">
              Authenticate with administrative credentials to manage store inventory, customer enquiries, and business settings.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2.5 p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            {/* Username Field */}
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Username or Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none select-none" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  autoComplete="username"
                  className="w-full bg-zinc-50/80 border border-zinc-200 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-950 font-medium placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 transition-all"
                />
              </div>
            </div>

            {/* Password Field with Reliable Show/Hide Toggle */}
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Password
              </label>

              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none select-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full bg-zinc-50/80 border border-zinc-200 rounded-xl pl-10 pr-12 py-3 text-sm text-zinc-950 font-medium placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 transition-all"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setShowPassword((prev) => !prev);
                  }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  title={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-8 h-8 rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-200/70 active:scale-95 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-zinc-950/20"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 pointer-events-none" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4 pointer-events-none" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-zinc-950 hover:bg-zinc-800 disabled:opacity-50 text-white font-semibold text-sm py-3 px-5 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 mt-4 active:scale-[0.99] group cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Links & Status Footnote */}
        <div className="mt-5 text-center flex flex-col items-center gap-2 text-xs text-zinc-500">
          <a
            href={publicSiteUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-950 transition-colors text-xs font-medium mt-0.5"
          >
            <span>Open Public Website</span>
            <ExternalLink className="w-3 h-3 text-zinc-400" />
          </a>
        </div>
      </div>
    </div>
  );
}
