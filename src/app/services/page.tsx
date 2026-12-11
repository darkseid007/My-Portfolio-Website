import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { FadeIn, HeroReveal } from '@/components/ui/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Website development, full-stack web applications, landing pages, SaaS development, and AI integration services by Mayank.',
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 lg:px-12">
      <HeroReveal>
        <div className="max-w-3xl space-y-4 mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
            Services / Capabilities
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#171717]">
            Focused engineering for ambitious products.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#77756F]">
            From high-craft editorial websites to full-stack SaaS applications, every engagement
            is scoped around clear deliverables and maintainable code.
          </p>
        </div>
      </HeroReveal>

      <div className="space-y-8">
        {SERVICES.map((service, idx) => (
          <FadeIn key={service.number} delay={idx * 0.04}>
            <section className="border border-[#E3E0D9] bg-[#FFFFFF] p-7 sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5 space-y-3">
                  <span className="font-mono text-xs text-[#C66A45]">
                    Service {service.number}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#171717]">
                    {service.title}
                  </h2>
                  <p className="text-sm font-medium text-[#171717]">{service.tagline}</p>
                  <p className="text-sm leading-relaxed text-[#77756F]">
                    {service.description}
                  </p>
                </div>

                <div className="lg:col-span-4 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">
                    Deliverables
                  </p>
                  <ul className="space-y-2 text-sm text-[#171717]">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="text-[#C66A45]">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">
                      Ideal Client
                    </p>
                    <p className="text-sm text-[#77756F]">{service.idealClient}</p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#E3E0D9] bg-[#F5F4F0] px-2.5 py-1 font-mono text-[11px] text-[#171717]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-[#171717] px-5 py-3 font-mono text-xs uppercase tracking-widest text-[#F5F4F0] hover:bg-[#C66A45] transition-colors"
                  >
                    <span>Discuss project</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </section>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
