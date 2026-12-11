import React from 'react';
import { redirect } from 'next/navigation';
import { requireAuth } from '@/lib/auth';
import { AdminSidebar } from '@/components/AdminSidebar';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAuth();

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="flex min-h-screen bg-zinc-50">
      <AdminSidebar
        adminUsername={session.username}
        adminFullName={session.fullName}
      />
      <main className="flex-1 p-6 sm:p-8 max-w-7xl mx-auto w-full overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
