import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FadeIn, HeroReveal } from '@/components/ui/MotionPrimitives';
import { TIMELINE_MILESTONES, SKILL_CATEGORIES } from '@/data/experience';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Mayank — creative full-stack developer, engineering philosophy, development journey, and technical focus.',
};

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* 1. Editorial Hero with Large Portrait */}
      <section className="mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-6">
            <HeroReveal delay={0.05}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
                About / Mayank
              </p>
            </HeroReveal>
            <HeroReveal delay={0.12}>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#171717]">
                Engineering with editorial{' '}
                <span className="italic text-[#C66A45]">precision</span> and clarity.
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.2}>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#77756F]">
                I&apos;m a Computer Science undergraduate and independent full-stack developer
                focused on building web applications that feel effortless to use and solid under
                the hood.
              </p>
            </HeroReveal>
          </div>

          <div className="lg:col-span-5">
            <HeroReveal delay={0.18}>
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#E3E0D9] bg-[#E3E0D9]">
                <Image
                  src="/images/portrait-editorial.jpg"
                  alt="Editorial portrait of Mayank in a minimalist studio"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* 2. Personal Introduction & 4. Professional Philosophy */}
      <section className="border-t border-[#E3E0D9] bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
                01 / Introduction
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl tracking-tight text-[#171717]">
                Bridging visual craft and full-stack systems.
              </h2>
            </FadeIn>
            <FadeIn delay={0.08} className="lg:col-span-8 space-y-5 text-base leading-relaxed text-[#77756F]">
              <p>
                My work sits between design and engineering. I care just as much about typographic
                hierarchy, spacing, and responsive behavior as I do about database schemas,
                server-side validation, and clean API contracts.
              </p>
              <p>
                Rather than relying on generic templates, I build custom digital products—from
                agricultural marketplaces and personal finance dashboards to editorial e-commerce
                storefronts—that communicate credibility from the first interaction.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. Development Journey Timeline */}
      <section className="border-t border-[#E3E0D9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              02 / Development Journey
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl tracking-tight text-[#171717] mb-12">
              Education &amp; milestones
            </h2>
          </FadeIn>

          <div className="space-y-8">
            {TIMELINE_MILESTONES.map((item, idx) => (
              <FadeIn key={item.title} delay={idx * 0.06}>
                <div className="grid grid-cols-1 gap-6 border-t border-[#E3E0D9] pt-8 lg:grid-cols-12">
                  <div className="lg:col-span-3 space-y-1.5">
                    <p className="font-mono text-xs text-[#171717]">{item.period}</p>
                    <span
                      className={`inline-block px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest border ${
                        item.status === 'In Progress'
                          ? 'border-[#C66A45] text-[#C66A45]'
                          : 'border-[#E3E0D9] text-[#77756F]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="lg:col-span-9 space-y-3">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#171717]">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#77756F]">
                      {item.organization}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-[#77756F]">
                      {item.description}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="text-sm text-[#171717] flex items-start gap-2">
                          <span className="text-[#C66A45] mt-1">•</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What I Enjoy Building & 6. Technologies */}
      <section className="border-t border-[#E3E0D9] bg-[#171918] text-[#F5F4F0] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
                03 / Focus Areas
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl tracking-tight">
                What I enjoy building.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-white/70">
                SaaS dashboards with calm data visualization, editorial brand websites,
                full-stack marketplaces, and practical AI-assisted workflows.
              </p>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {SKILL_CATEGORIES.map((group) => (
                <div key={group.category} className="border border-white/10 bg-white/[0.03] p-5 space-y-4">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-[#C66A45]">
                    {group.category}
                  </h3>
                  <ul className="space-y-2 text-sm text-white/80">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 7. Personal Interests & 8. CTA */}
      <section className="border-t border-[#E3E0D9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
                  04 / Beyond Code
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#171717]">
                  Personal interests
                </h2>
                <p className="text-base leading-relaxed text-[#77756F]">
                  Outside of software engineering, I follow architectural minimalism, editorial
                  print design, and developer tooling workflows. I enjoy breaking down complex
                  product interfaces to understand why they feel intuitive.
                </p>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 bg-[#171717] px-7 py-4 font-mono text-xs uppercase tracking-widest text-[#F5F4F0] hover:bg-[#C66A45] transition-colors"
                >
                  <span>Work together</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
