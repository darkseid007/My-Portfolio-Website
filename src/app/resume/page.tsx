import type { Metadata } from 'next';
import { SKILL_CATEGORIES } from '@/data/experience';
import { PrintResumeButton } from '@/components/ui/PrintResumeButton';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Professional web-based and print-ready resume of Mayank.',
};

const RESUME_EXPERIENCE = [
  {
    title: 'Full-Stack - AI Developer',
    organization: 'Personal Studio & Open Source',
    period: '2025 – Present',
    bullets: [
      'Architect and deploy full-stack web applications using Next.js, TypeScript, Node.js, and PostgreSQL/MongoDB, including KrishiSetu and FinFlow.',
      'Translate Figma layouts into responsive, accessible frontend interfaces backed by RESTful and AI APIs.',
    ],
  },
  {
    title: 'Web & Frontend Engineering Foundations',
    organization: 'Self-Directed Learning & Projects',
    period: '2023 – 2024',
    bullets: [
      'Built interactive web applications while mastering semantic HTML5, modern CSS3, JavaScript (ES6+), TypeScript, and React component architecture.',
      'Developed modular, mobile-first responsive layout systems and version-controlled workflows using Git and GitHub.',
    ],
  },
];

const RESUME_PROJECTS = [
  {
    title: 'KrishiSetu — Agricultural Marketplace Platform',
    year: '2026',
    techStack: 'Next.js, TypeScript, PostgreSQL, Tailwind CSS, REST APIs, AI APIs',
    bullets: [
      'Engineered a full-stack digital marketplace connecting farmers, Farmer Producer Organizations (FPOs), and buyers for direct agricultural trade.',
      'Built relational data models in PostgreSQL alongside RESTful and AI-assisted API endpoints to streamline crop discovery and buyer-seller workflows.',
    ],
  },
  {
    title: 'FinFlow — Personal Finance SaaS Dashboard',
    year: '2026',
    techStack: 'Next.js, TypeScript, React, PostgreSQL, Tailwind CSS, Zod',
    bullets: [
      'Built a high-clarity personal finance tracking dashboard featuring structured data views, PostgreSQL persistence, and end-to-end Zod schema validation.',
    ],
  },
];

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-12 pb-24 sm:px-8 lg:px-12">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E3E0D9]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
            Curriculum Vitae
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#171717]">Resume</h1>
        </div>
        <PrintResumeButton />
      </div>

      {/* Print-Friendly Resume Sheet */}
      <div className="border border-[#E3E0D9] bg-[#FFFFFF] p-8 sm:p-12 space-y-9">
        {/* Header */}
        <header className="border-b border-[#E3E0D9] pb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="font-serif text-4xl text-[#171717]">MAYANK</h2>
            <p className="mt-1 font-mono text-xs uppercase tracking-widest text-[#C66A45]">
              Full-Stack - AI Software Developer
            </p>
          </div>
          <div className="font-mono text-xs text-[#77756F] space-y-1 sm:text-right">
            <p>hello@mayank.dev</p>
            <p>github.com · linkedin.com</p>
            <p>India (IST)</p>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="space-y-2">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#77756F]">
            Professional Summary
          </h3>
          <p className="text-sm leading-relaxed text-[#171717]">
            Full-Stack - AI Software Developer and 3rd-year Computer Science &amp; Engineering
            undergraduate specializing in end-to-end web architecture, SaaS dashboards, and
            AI-assisted applications. Experienced in building responsive, type-safe platforms using
            Next.js (App Router), TypeScript, React, Tailwind CSS, Node.js, and PostgreSQL, with
            strong focus on clean database design, API integration, and high-clarity user
            interfaces.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#77756F]">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SKILL_CATEGORIES.map((group) => (
              <div key={group.category} className="space-y-1.5">
                <p className="font-mono text-[11px] font-medium text-[#171717]">
                  {group.category}
                </p>
                <p className="text-xs leading-relaxed text-[#77756F]">
                  {group.items.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#77756F]">
            Experience
          </h3>
          <div className="space-y-5">
            {RESUME_EXPERIENCE.map((exp) => (
              <div key={exp.title} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-medium text-base text-[#171717]">
                    {exp.title} — <span className="font-normal text-[#77756F]">{exp.organization}</span>
                  </h4>
                  <span className="font-mono text-xs text-[#77756F]">{exp.period}</span>
                </div>
                <ul className="space-y-1 text-sm text-[#77756F]">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="text-[#C66A45]">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#77756F]">
            Projects
          </h3>
          <div className="space-y-5">
            {RESUME_PROJECTS.map((p) => (
              <div key={p.title} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-medium text-base text-[#171717]">{p.title}</h4>
                  <span className="font-mono text-xs text-[#77756F]">{p.year}</span>
                </div>
                <p className="text-xs font-mono text-[#C66A45]">Tech Stack: {p.techStack}</p>
                <ul className="space-y-1 text-sm text-[#77756F]">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="text-[#C66A45]">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-2 border-t border-[#E3E0D9] pt-6">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#77756F]">
            Education
          </h3>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-medium text-base text-[#171717]">
              B.Tech in Computer Science &amp; Engineering (CSE) — JSS Academy of Technical
              Education, Noida
            </h4>
            <span className="font-mono text-xs text-[#77756F]">2024 – Present (3rd Year)</span>
          </div>
          <p className="text-sm text-[#77756F]">
            <span className="font-medium text-[#171717]">CGPA: 7.5</span> · Relevant Coursework
            &amp; Focus: Software Engineering Fundamentals, Data Structures, Database Management
            Systems (DBMS), Modern Web Architecture
          </p>
        </section>
      </div>
    </div>
  );
}
