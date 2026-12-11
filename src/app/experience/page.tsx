import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  TIMELINE_MILESTONES,
  SKILL_CATEGORIES,
  CURRENT_LEARNING,
} from '@/data/experience';
import { FadeIn, HeroReveal } from '@/components/ui/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Experience & Skills',
  description:
    'Education, development milestones, technical skills, and current learning of Mayank.',
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 lg:px-12 space-y-20">
      <HeroReveal>
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
            Experience &amp; Skills
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#171717]">
            Technical foundation &amp; continuous craft.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#77756F]">
            An honest overview of my academic background, independent full-stack builds, core
            technologies, and active areas of study.
          </p>
        </div>
      </HeroReveal>

      {/* Timeline */}
      <section className="space-y-8">
        <h2 className="font-serif text-3xl sm:text-4xl text-[#171717]">
          Education &amp; Development Timeline
        </h2>
        <div className="space-y-6">
          {TIMELINE_MILESTONES.map((item, idx) => (
            <FadeIn key={item.title} delay={idx * 0.05}>
              <div className="border border-[#E3E0D9] bg-[#FFFFFF] p-6 sm:p-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-3 space-y-2">
                  <p className="font-mono text-xs text-[#171717]">{item.period}</p>
                  <span className="inline-block border border-[#E3E0D9] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#C66A45]">
                    {item.status}
                  </span>
                </div>
                <div className="lg:col-span-9 space-y-2">
                  <h3 className="font-serif text-2xl text-[#171717]">{item.title}</h3>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#77756F]">
                    {item.organization}
                  </p>
                  <p className="text-sm leading-relaxed text-[#77756F]">{item.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Categorized Skills */}
      <section className="space-y-8">
        <h2 className="font-serif text-3xl sm:text-4xl text-[#171717]">
          Technical Skills &amp; Tools
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_CATEGORIES.map((group) => (
            <FadeIn key={group.category} className="border border-[#E3E0D9] bg-[#FFFFFF] p-6 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#C66A45]">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="border border-[#E3E0D9] bg-[#F5F4F0] px-3 py-1.5 font-mono text-xs text-[#171717]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Current Learning */}
      <section className="border border-[#E3E0D9] bg-[#171918] text-[#F5F4F0] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
            Currently Exploring
          </p>
          <ul className="space-y-2 text-sm sm:text-base text-white/80">
            {CURRENT_LEARNING.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#C66A45]">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <Link
          href="/resume"
          className="inline-flex items-center gap-2 bg-[#C66A45] px-6 py-3.5 font-mono text-xs uppercase tracking-widest text-white hover:bg-[#b25b38] transition-colors self-start lg:self-auto"
        >
          <span>View Resume</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
