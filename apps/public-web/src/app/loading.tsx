import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] bg-white flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-zinc-800" />
    </div>
  );
}
