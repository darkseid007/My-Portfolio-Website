import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { HeroReveal } from '@/components/ui/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Mayank for freelance web development, SaaS builds, or software engineering roles.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 lg:px-12">
      <HeroReveal>
        <div className="max-w-3xl space-y-4 mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
            Contact / Project Enquiry
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#171717]">
            Let&apos;s build something meaningful.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#77756F]">
            Share a few details about your project, timeline, or engineering role. I typically
            respond within 24–48 hours.
          </p>
        </div>
      </HeroReveal>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-8">
          <div className="border border-[#E3E0D9] bg-[#FFFFFF] p-6 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">
              Availability
            </p>
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#3B6E4C]" aria-hidden="true" />
              <span className="text-sm font-medium text-[#171717]">
                Open for freelance &amp; internships
              </span>
            </div>
            <p className="text-xs text-[#77756F]">India · IST (UTC+5:30)</p>
          </div>

          <div className="border border-[#E3E0D9] bg-[#FFFFFF] p-6 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">
              Direct Channels
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:hello@mayank.dev"
                  className="inline-flex items-center gap-1.5 text-[#171717] hover:text-[#C66A45] transition-colors"
                >
                  <span>hello@mayank.dev</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#171717] hover:text-[#C66A45] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#171717] hover:text-[#C66A45] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
