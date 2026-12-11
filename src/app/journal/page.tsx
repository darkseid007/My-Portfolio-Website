import type { Metadata } from 'next';
import { JournalList } from '@/components/journal/JournalList';
import { HeroReveal } from '@/components/ui/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Journal',
  description:
    'Engineering notes, architectural essays, and reflections on web development, React, and AI integration.',
};

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 lg:px-12">
      <HeroReveal>
        <div className="space-y-4 mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
            Journal / Authored Notes
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#171717]">
            Writing on craft &amp; engineering.
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#77756F]">
            Practical notes on editorial web design, type-safe full-stack patterns, and building
            thoughtful AI-assisted interfaces.
          </p>
        </div>
      </HeroReveal>

      <JournalList />
    </div>
  );
}
