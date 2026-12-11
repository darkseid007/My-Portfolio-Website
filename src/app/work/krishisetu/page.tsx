import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FadeIn, HeroReveal } from '@/components/ui/MotionPrimitives';

export const metadata: Metadata = {
  title: 'KrishiSetu Case Study',
  description:
    'Connecting farmers, FPOs and buyers through a smarter agricultural marketplace.',
};

export default function KrishiSetuCaseStudy() {
  return (
    <article className="w-full">
      {/* 1. Full-Screen Project Cover */}
      <section className="relative min-h-[70vh] flex items-end bg-[#171918] text-[#F5F4F0] overflow-hidden">
        <Image
          src="/images/work-krishisetu.jpg"
          alt="KrishiSetu — Modern Indian agricultural fields at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171918] via-[#171918]/40 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <HeroReveal>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/75 hover:text-white mb-8"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Work</span>
            </Link>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              Case Study 01 / Full-Stack &amp; AI-Powered
            </p>
            <h1 className="mt-3 font-serif text-5xl sm:text-7xl tracking-tight">KrishiSetu</h1>
            <p className="mt-4 max-w-2xl text-lg sm:text-xl text-white/85">
              Connecting farmers, FPOs and buyers through a smarter agricultural marketplace.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* 2. Project Overview */}
      <section className="border-b border-[#E3E0D9] bg-[#FFFFFF] py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">Role</p>
            <p className="mt-1.5 text-sm font-medium text-[#171717]">Full-Stack Developer &amp; UI</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">Year</p>
            <p className="mt-1.5 text-sm font-medium text-[#171717]">2026</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">Domain</p>
            <p className="mt-1.5 text-sm font-medium text-[#171717]">AgriTech Marketplace</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">Stack</p>
            <p className="mt-1.5 text-sm font-medium text-[#171717]">
              Next.js, TypeScript, PostgreSQL, AI APIs
            </p>
          </div>
        </div>
      </section>

      {/* 3. Problem Statement & 4. Target Users */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              01 / Problem Statement
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#171717]">
              Fragmented discovery between producers and bulk buyers.
            </h2>
            <p className="text-base leading-relaxed text-[#77756F]">
              Smallholder farmers and Farmer Producer Organizations (FPOs) often rely on opaque
              intermediaries to discover regional demand, compare mandi pricing, and coordinate
              logistics. Buyers, meanwhile, struggle to verify lot quality and aggregate supply
              efficiently.
            </p>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              02 / Target Users &amp; Objectives
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Farmers & FPOs',
                  desc: 'Publish verified harvest lots, view regional price bands, and connect directly with institutional buyers.',
                },
                {
                  title: 'Wholesale Buyers',
                  desc: 'Filter produce by crop grade, location, and harvest window with transparent FPO aggregation.',
                },
              ].map((u) => (
                <div key={u.title} className="border border-[#E3E0D9] bg-[#FFFFFF] p-5 space-y-2">
                  <h3 className="font-serif text-xl text-[#171717]">{u.title}</h3>
                  <p className="text-sm leading-relaxed text-[#77756F]">{u.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. Key Features */}
      <section className="border-t border-[#E3E0D9] bg-[#171918] text-[#F5F4F0] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              03 / Key Features
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl mb-12">
              Platform capabilities
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: 'Farmer & FPO Listings',
                desc: 'Structured crop listings with quantity, grade, harvest date, and FPO verification status.',
              },
              {
                title: 'Buyer Discovery',
                desc: 'Multi-criteria filtering by region, commodity, and minimum order quantity.',
              },
              {
                title: 'Market Information',
                desc: 'Regional mandi reference rates and seasonal availability indicators.',
              },
              {
                title: 'Logistics Coordination',
                desc: 'Pickup scheduling and route-ready lot summaries for bulk transport.',
              },
              {
                title: 'AI-Assisted Discovery',
                desc: 'Natural-language crop & pricing queries powered by server-side AI APIs.',
              },
              {
                title: 'Role-Based Access',
                desc: 'Dedicated dashboards for farmers, FPO coordinators, and verified buyers.',
              },
            ].map((feat) => (
              <div key={feat.title} className="border border-white/10 bg-white/[0.03] p-6 space-y-2">
                <h3 className="font-serif text-2xl text-[#F5F4F0]">{feat.title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Technical Architecture & Learnings */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              04 / Technical Architecture
            </p>
            <h2 className="font-serif text-3xl text-[#171717]">
              Relational data integrity &amp; clean API boundaries
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#77756F]">
              Built with Next.js App Router and TypeScript. PostgreSQL models farmers, FPOs,
              listings, and buyer inquiries with strict foreign-key constraints. AI-assisted
              discovery runs through Next.js Route Handlers so API keys remain strictly server-side.
            </p>
          </FadeIn>
          <FadeIn delay={0.08} className="lg:col-span-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              05 / Challenges &amp; Learnings
            </p>
            <h2 className="font-serif text-3xl text-[#171717]">
              Designing for low-bandwidth &amp; mobile-first clarity
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#77756F]">
              Agricultural users frequently access tools on mid-range mobile devices. Keeping
              forms concise, avoiding heavy client-side bundles, and prioritizing high-contrast
              typography ensured the interface remained legible and responsive.
            </p>
          </FadeIn>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-[#E3E0D9] pt-8">
          <Link
            href="/work"
            className="font-mono text-xs uppercase tracking-widest text-[#77756F] hover:text-[#171717]"
          >
            &larr; All Projects
          </Link>
          <Link
            href="/work/finflow"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#171717] hover:text-[#C66A45]"
          >
            <span>Next: FinFlow</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
