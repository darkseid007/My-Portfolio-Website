'use client';

import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-[#E3E0D9] bg-[#F5F4F0] text-[#171717]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center border border-[#171717] bg-[#171717] text-[#F5F4F0] font-mono text-xs font-medium">
                M.
              </span>
              <span className="font-mono text-xs font-medium tracking-[0.18em] uppercase">
                MAYANK.DEV
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#77756F]">
              Independent creative &amp; full-stack developer crafting modern websites,
              intelligent applications, and thoughtful digital products.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">
              Navigation
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/work" className="hover:text-[#C66A45] transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C66A45] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#C66A45] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-[#C66A45] transition-colors">
                  Experience &amp; Skills
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#C66A45] transition-colors">
                  Journal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C66A45] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-[#C66A45] transition-colors">
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">
              Connect
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:hello@mayank.dev"
                  className="inline-flex items-center gap-1 hover:text-[#C66A45] transition-colors"
                >
                  <span>hello@mayank.dev</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C66A45] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C66A45] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E3E0D9] pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#77756F]">
            &copy; 2026 Mayank. Crafted with Next.js &amp; TypeScript.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#171717] hover:text-[#C66A45] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A45]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
