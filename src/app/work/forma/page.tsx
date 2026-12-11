import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FormaStoreDemo } from '@/components/projects/FormaStoreDemo';
import { FadeIn, HeroReveal } from '@/components/ui/MotionPrimitives';

export const metadata: Metadata = {
  title: 'FORMA Case Study',
  description: 'Editorial luxury fashion e-commerce experience.',
};

export default function FormaCaseStudy() {
  return (
    <article className="w-full">
      {/* Campaign Hero */}
      <section className="mx-auto max-w-7xl px-5 pt-14 pb-16 sm:px-8 lg:px-12">
        <HeroReveal>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#77756F] hover:text-[#171717] mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Work</span>
          </Link>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
                Case Study 03 / Fashion E-Commerce
              </p>
              <h1 className="font-serif text-5xl sm:text-7xl tracking-tight text-[#171717]">
                FORMA
              </h1>
              <p className="text-lg text-[#77756F]">
                A minimalist luxury fashion storefront designed around full-bleed editorial
                photography, restrained product cards, and an interactive shopping bag.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#E3E0D9]">
                <Image
                  src="/images/work-forma.jpg"
                  alt="FORMA Autumn/Winter editorial campaign"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </HeroReveal>
      </section>

      {/* Interactive Storefront Demo */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45] mb-4">
            Interactive Collection &amp; Bag Demo
          </p>
          <FormaStoreDemo />
        </FadeIn>
      </section>

      {/* Narrative */}
      <section className="border-t border-[#E3E0D9] bg-[#FFFFFF] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <FadeIn className="space-y-3">
            <h2 className="font-serif text-3xl text-[#171717]">Editorial Visual Direction</h2>
            <p className="text-base leading-relaxed text-[#77756F]">
              FORMA removes the visual noise typical of e-commerce templates—no countdown
              banners, no cluttered badges. High-contrast serif titles and generous whitespace let
              garment silhouettes and fabric textures lead.
            </p>
          </FadeIn>
          <FadeIn delay={0.08} className="space-y-3">
            <h2 className="font-serif text-3xl text-[#171717]">Technical Implementation</h2>
            <p className="text-base leading-relaxed text-[#77756F]">
              Built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion for
              smooth collection filtering and responsive mobile drawer interactions.
            </p>
          </FadeIn>
        </div>

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 mt-14 flex items-center justify-between border-t border-[#E3E0D9] pt-8">
          <Link
            href="/work/finflow"
            className="font-mono text-xs uppercase tracking-widest text-[#77756F] hover:text-[#171717]"
          >
            &larr; Previous: FinFlow
          </Link>
          <Link
            href="/work/nexus"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#171717] hover:text-[#C66A45]"
          >
            <span>Next: Nexus</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
