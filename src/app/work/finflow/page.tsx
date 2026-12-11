import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FinFlowDemo } from '@/components/projects/FinFlowDemo';
import { FadeIn, HeroReveal } from '@/components/ui/MotionPrimitives';

export const metadata: Metadata = {
  title: 'FinFlow Case Study',
  description: 'A calm, high-clarity personal finance SaaS dashboard.',
};

export default function FinFlowCaseStudy() {
  return (
    <article className="w-full">
      {/* Hero */}
      <section className="bg-[#0F172A] text-[#F8FAFC] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <HeroReveal>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/70 hover:text-white mb-8"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Work</span>
            </Link>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              Case Study 02 / Fintech SaaS
            </p>
            <h1 className="mt-3 font-serif text-5xl sm:text-7xl tracking-tight">FinFlow</h1>
            <p className="mt-4 max-w-2xl text-lg sm:text-xl text-white/80">
              A personal finance SaaS dashboard built around dark navy and warm white surfaces,
              clear data visualization, and zero visual clutter.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="mx-auto max-w-7xl px-5 -mt-10 sm:px-8 lg:px-12">
        <FinFlowDemo />
      </section>

      {/* Case Study Narrative */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 space-y-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              01 / Problem &amp; UX Decisions
            </p>
            <h2 className="font-serif text-3xl text-[#171717]">
              Reducing financial anxiety through calm hierarchy
            </h2>
            <p className="text-base leading-relaxed text-[#77756F]">
              Many personal finance tools overwhelm users with dense charts, loud colors, and
              competing alerts. FinFlow pairs deep navy surfaces with warm alabaster cards so
              balances, budgets, and savings goals are scannable at a glance.
            </p>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-6 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              02 / Architecture &amp; Authentication
            </p>
            <h2 className="font-serif text-3xl text-[#171717]">
              Type-safe full-stack financial ledger
            </h2>
            <p className="text-base leading-relaxed text-[#77756F]">
              Implemented with Next.js App Router, TypeScript, Zod schema validation, and
              PostgreSQL. Session-based authentication isolates user ledgers, while server-side
              aggregation computes monthly cashflow and category budgets cleanly.
            </p>
          </FadeIn>
        </div>

        <div className="flex items-center justify-between border-t border-[#E3E0D9] pt-8">
          <Link
            href="/work/krishisetu"
            className="font-mono text-xs uppercase tracking-widest text-[#77756F] hover:text-[#171717]"
          >
            &larr; Previous: KrishiSetu
          </Link>
          <Link
            href="/work/forma"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#171717] hover:text-[#C66A45]"
          >
            <span>Next: FORMA</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
