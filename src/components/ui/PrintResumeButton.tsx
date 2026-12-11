'use client';

import { Printer } from 'lucide-react';

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 bg-[#171717] px-6 py-3 font-mono text-xs uppercase tracking-widest text-[#F5F4F0] hover:bg-[#C66A45] transition-colors"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Save / Print PDF</span>
    </button>
  );
}
