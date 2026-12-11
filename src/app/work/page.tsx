import type { Metadata } from 'next';
import { WorkGallery } from '@/components/projects/WorkGallery';
import { HeroReveal } from '@/components/ui/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected full-stack, SaaS, e-commerce, and AI-powered case studies by Mayank.',
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 lg:px-12">
      <HeroReveal>
        <div className="max-w-3xl space-y-4 mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
            Selected Work / Portfolio
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#171717]">
            Products engineered from concept to deployment.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#77756F]">
            Each case study explores a distinct domain—combining editorial visual direction with
            real full-stack architecture.
          </p>
        </div>
      </HeroReveal>

      <WorkGallery />
    </div>
  );
}
