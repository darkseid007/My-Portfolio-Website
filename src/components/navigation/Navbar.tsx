'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const NAV_LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`no-print sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F5F4F0]/90 backdrop-blur-md border-b border-[#E3E0D9]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Custom Monogram + MAYANK.DEV */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A45] rounded-sm"
          aria-label="MAYANK.DEV Home"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#171717] bg-[#171717] text-[#F5F4F0] font-mono text-xs font-medium tracking-tighter transition-colors group-hover:bg-[#C66A45] group-hover:border-[#C66A45]">
            M.
          </span>
          <span className="font-mono text-xs font-medium tracking-[0.18em] uppercase">
            MAYANK.DEV
          </span>
        </Link>

        {/* Right: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href === '/work' && pathname.startsWith('/work/'));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A45] rounded-sm ${
                  isActive
                    ? 'text-[#171717] font-medium'
                    : 'text-[#77756F] hover:text-[#171717]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 h-[1.5px] w-full bg-[#C66A45]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}

          <Link
            href="/resume"
            className={`inline-flex items-center gap-1.5 border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A45] ${
              pathname === '/resume'
                ? 'border-[#171717] bg-[#171717] text-[#F5F4F0]'
                : 'border-[#E3E0D9] bg-[#FFFFFF] text-[#171717] hover:border-[#171717]'
            }`}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center p-2 text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A45]"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-b border-[#E3E0D9] bg-[#F5F4F0]"
          >
            <nav className="flex flex-col px-5 py-6 space-y-4" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href === '/work' && pathname.startsWith('/work/'));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between py-2 text-lg font-serif tracking-tight border-b border-[#E3E0D9]/60 ${
                      isActive ? 'text-[#C66A45]' : 'text-[#171717]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#C66A45]">
                        Active
                      </span>
                    )}
                  </Link>
                );
              })}
              <Link
                href="/resume"
                className="mt-2 inline-flex items-center justify-center gap-2 border border-[#171717] bg-[#171717] px-4 py-3 font-mono text-xs uppercase tracking-widest text-[#F5F4F0]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume &amp; PDF</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
