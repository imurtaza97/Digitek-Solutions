'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Wrench,
  Laptop,
  Briefcase,
  FolderTree,
  Inbox,
  Settings,
  Database,
  ExternalLink,
  LogOut,
  Users,
} from 'lucide-react';
import { adminApiUrl, publicSiteUrl } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Services', href: '/dashboard/services', icon: Wrench },
  { label: 'Products', href: '/dashboard/products', icon: Laptop },
  { label: 'Projects', href: '/dashboard/projects', icon: Briefcase },
  { label: 'Categories', href: '/dashboard/categories', icon: FolderTree },
  { label: 'Enquiries', href: '/dashboard/enquiries', icon: Inbox },
  { label: 'Admins', href: '/dashboard/admins', icon: Users },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
  { label: 'Backup DB', href: '/dashboard/backup', icon: Database },
];

export function AdminSidebar({
  adminUsername,
  adminFullName,
}: {
  adminUsername: string;
  adminFullName?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    try {
      await fetch(adminApiUrl('/api/auth/logout'), { method: 'POST' });
      router.push('/login');
      router.refresh();
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <aside className="w-64 bg-zinc-100 text-zinc-700 flex flex-col justify-between h-screen sticky top-0 border-r border-zinc-200/90 shrink-0 select-none">
      {/* Brand Header */}
      <div>
        <div className="px-5 py-5 border-b border-zinc-200/80">
          <Link href="/dashboard" className="flex flex-col gap-1.5 group">
            <div className="flex items-end leading-none">
              <span className="text-3xl sm:text-[32px] font-bold font-iceland tracking-wide whitespace-nowrap text-zinc-950 group-hover:text-zinc-800 transition-colors">
                DigiTek
              </span>
              <span className="text-base lowercase pb-0.5 font-iceland tracking-wider text-zinc-500">
                .solutions
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-200/70 text-zinc-700 border border-zinc-300/60 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Admin Console
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${isActive
                  ? 'bg-white text-zinc-950 font-semibold shadow-2xs border border-zinc-200/80'
                  : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/60'
                  }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-zinc-900' : 'text-zinc-500'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Area: User & Actions */}
      <div className="p-3 border-t border-zinc-200/80 space-y-2">
        <a
          href={publicSiteUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-xs font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/60 transition-colors"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
            <span>Public Website</span>
          </span>
          <span className="text-[10px] text-zinc-400 font-mono">:3000</span>
        </a>

        <div className="pt-2 border-t border-zinc-200/70 flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5 truncate">
            <div className="w-8 h-8 rounded-full bg-zinc-200 border border-zinc-300/80 flex items-center justify-center text-xs font-bold text-zinc-700 shrink-0">
              {(adminFullName || adminUsername || 'A').charAt(0).toUpperCase()}
            </div>
            <div className="truncate">
              <span className="text-xs text-zinc-900 font-bold block truncate">
                {adminFullName || adminUsername}
              </span>
              <span className="flex items-center gap-1 text-[10px] text-zinc-500 font-medium truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                @{adminUsername}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            title="Log Out"
            className="p-1.5 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
