'use client';

import { ArrowUp } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.13] bg-[#141412] text-[#a8a49b]">
      <div className="preview-wrap flex flex-col gap-5 py-8 font-mono text-[11px] font-medium uppercase tracking-[0.14em] min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between">
        <p>© 2026 Arkar Yan. All rights reserved.</p>
        <p className="text-[#6f6c64]">Full-Stack &amp; AI Product Engineer</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex w-fit items-center gap-2 font-semibold text-[#f4f2ec] transition-colors hover:text-[#f2b33d]"
        >
          Back to top
          <ArrowUp className="h-4 w-4 text-[#e8262d]" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
