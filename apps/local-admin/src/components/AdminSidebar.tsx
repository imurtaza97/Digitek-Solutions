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
  Cpu,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Services', href: '/dashboard/services', icon: Wrench },
  { label: 'Products', href: '/dashboard/products', icon: Laptop },
  { label: 'Projects', href: '/dashboard/projects', icon: Briefcase },
  { label: 'Categories', href: '/dashboard/categories', icon: FolderTree },
  { label: 'Enquiries', href: '/dashboard/enquiries', icon: Inbox },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
  { label: 'Backup DB', href: '/dashboard/backup', icon: Database },
];

export function AdminSidebar({
  adminUsername,
}: {
  adminUsername: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
      router.refresh();
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <aside className="w-64 bg-zinc-950 text-zinc-300 flex flex-col justify-between h-screen sticky top-0 border-r border-zinc-800 shrink-0">
      {/* Brand Header */}
      <div>
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-white text-zinc-950 flex items-center justify-center font-bold">
              <Cpu className="w-5 h-5 text-zinc-950" />
            </div>
            <div>
              <span className="text-sm font-bold text-white tracking-tight block">
                DIGITEK ADMIN
              </span>
              <span className="text-[10px] text-zinc-500 font-mono uppercase block">
                Local Host • Port 3001
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1">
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
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-zinc-800 text-white font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Area: User & Actions */}
      <div className="p-4 border-t border-zinc-800 space-y-3">
        <a
          href="http://localhost:3000"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
        >
          <span>View Public Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
          <div className="truncate pr-2">
            <span className="text-xs text-white font-medium block truncate">
              {adminUsername}
            </span>
            <span className="text-[10px] text-emerald-400 block font-mono">
              Online
            </span>
          </div>

          <button
            onClick={handleLogout}
            title="Log Out"
            className="p-1.5 text-zinc-400 hover:text-rose-400 hover:bg-zinc-900 rounded-md transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
