import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NexusWorkflowDemo } from '@/components/projects/NexusWorkflowDemo';
import { FadeIn, HeroReveal } from '@/components/ui/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Nexus Case Study',
  description: 'A modern SaaS productivity and workflow orchestration application.',
};

export default function NexusCaseStudy() {
  return (
    <article className="w-full">
      <section className="bg-[#171918] text-[#F5F4F0] py-20 sm:py-28">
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
              Case Study 04 / SaaS Productivity
            </p>
            <h1 className="mt-3 font-serif text-5xl sm:text-7xl tracking-tight">Nexus</h1>
            <p className="mt-4 max-w-2xl text-lg sm:text-xl text-white/80">
              A modern SaaS productivity and workflow application combining sprint task
              management, team collaboration, and automated triggers.
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 -mt-10 sm:px-8 lg:px-12">
        <NexusWorkflowDemo />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              title: 'Component Architecture',
              desc: 'Modular, reusable UI primitives with strict TypeScript interfaces for boards, drawers, and settings.',
            },
            {
              title: 'Authentication & Database',
              desc: 'Role-based workspace access backed by MongoDB/PostgreSQL schemas and validated API routes.',
            },
            {
              title: 'Workflow Automation',
              desc: 'Event-driven triggers that summarize sprint progress and notify collaborators without manual overhead.',
            },
          ].map((item) => (
            <FadeIn key={item.title} className="border border-[#E3E0D9] bg-[#FFFFFF] p-6 space-y-2">
              <h2 className="font-serif text-2xl text-[#171717]">{item.title}</h2>
              <p className="text-sm leading-relaxed text-[#77756F]">{item.desc}</p>
            </FadeIn>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#E3E0D9] pt-8">
          <Link
            href="/work/forma"
            className="font-mono text-xs uppercase tracking-widest text-[#77756F] hover:text-[#171717]"
          >
            &larr; Previous: FORMA
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#171717] hover:text-[#C66A45]"
          >
            <span>Start a project</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
