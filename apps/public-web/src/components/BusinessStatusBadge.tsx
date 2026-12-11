'use client';

import React, { useState, useEffect } from 'react';

export function BusinessStatusBadge() {
  const [status, setStatus] = useState<{
    isOpen: boolean;
    label: string;
    sublabel?: string;
  }>({
    isOpen: true,
    label: 'Open Today',
  });

  useEffect(() => {
    function computeStatus() {
      // Calculate current day and time in Indian Standard Time (IST)
      const now = new Date();
      const istString = now.toLocaleString('en-US', {
        timeZone: 'Asia/Kolkata',
      });
      const istDate = new Date(istString);
      const day = istDate.getDay(); // 0 = Sunday, 1-6 = Monday to Saturday
      const hours = istDate.getHours();
      const minutes = istDate.getMinutes();
      const currentMinutes = hours * 60 + minutes;

      const openMinutes = 9 * 60; // 9:00 AM
      const closeMinutes = 20 * 60; // 8:00 PM (20:00)

      // Sunday: Closed
      if (day === 0) {
        setStatus({
          isOpen: false,
          label: 'Closed Today',
          sublabel: 'Sunday Closed • Opens Monday 9:00 AM',
        });
        return;
      }

      // Monday – Saturday: 9:00 AM to 8:00 PM
      if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
        setStatus({
          isOpen: true,
          label: 'Open Today',
          sublabel: '9:00 AM – 8:00 PM',
        });
      } else if (currentMinutes < openMinutes) {
        setStatus({
          isOpen: false,
          label: 'Opens at 9:00 AM',
          sublabel: 'Today: 9:00 AM – 8:00 PM',
        });
      } else {
        setStatus({
          isOpen: false,
          label: 'Closed for Today',
          sublabel: day === 6 ? 'Opens Monday 9:00 AM' : 'Opens tomorrow 9:00 AM',
        });
      }
    }

    computeStatus();
    const timer = setInterval(computeStatus, 60000);
    return () => clearInterval(timer);
  }, []);

  if (status.isOpen) {
    return (
      <span
        title={status.sublabel || 'Mon - Sat: 9:00 AM – 8:00 PM'}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200/60 transition-colors"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span>{status.label}</span>
      </span>
    );
  }

  return (
    <span
      title={status.sublabel || 'Mon - Sat: 9:00 AM – 8:00 PM (Sunday Closed)'}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 text-[11px] font-semibold border border-zinc-200 transition-colors"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
      <span>{status.label}</span>
    </span>
  );
}

export default BusinessStatusBadge;

