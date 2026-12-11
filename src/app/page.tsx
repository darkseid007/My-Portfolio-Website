import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, ArrowDown } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { ProjectVisual } from '@/components/projects/ProjectVisual';
import { FadeIn, HeroReveal } from '@/components/ui/MotionPrimitives';

const CAPABILITIES = [
  {
    number: '01',
    title: 'Frontend Development',
    description:
      'Editorial interfaces, responsive design systems, and fluid micro-interactions engineered with React, Next.js, and TypeScript.',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    number: '02',
    title: 'Full-Stack Development',
    description:
      'End-to-end web applications with secure authentication, REST APIs, and relational or document databases.',
    tags: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB'],
  },
  {
    number: '03',
    title: 'UI/UX Implementation',
    description:
      'Translating product concepts into clear typographic hierarchies, accessible components, and deliberate mobile layouts.',
    tags: ['Design Systems', 'Framer Motion', 'WCAG 2.2 AA', 'Responsive UI'],
  },
  {
    number: '04',
    title: 'AI Integration',
    description:
      'Embedding practical LLM capabilities—summarization, smart discovery, and workflow automation—into real web products.',
    tags: ['AI APIs', 'Next.js Route Handlers', 'Structured Outputs'],
  },
];

const TECH_STACK = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'Git',
  'Docker',
  'REST APIs',
  'AI APIs',
];

const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Clarify product goals, user needs, technical constraints, and success criteria.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Establish visual hierarchy, editorial layout, component architecture, and data models.',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Build clean, type-safe frontend and backend systems with responsive precision.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'Verify accessibility, performance, and edge cases before shipping a production build.',
  },
];

export default function HomePage() {
  return (
    <div className="w-full">
      {/* SECTION 2: HERO */}
      <section className="relative mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28 lg:px-12 lg:pt-24 lg:pb-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-8">
            <HeroReveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#77756F]">
                  INDEPENDENT CREATIVE DEVELOPER
                </span>
                <span className="inline-flex items-center gap-2 border border-[#E3E0D9] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] text-[#171717]">
                  <span className="h-2 w-2 rounded-full bg-[#3B6E4C]" aria-hidden="true" />
                  Available for freelance &amp; roles
                </span>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.12}>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[5.25rem] leading-[1.01] tracking-[-0.025em] text-[#171717]">
                I build digital experiences that make ideas{' '}
                <span className="italic text-[#C66A45]">impossible</span> to ignore.
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#77756F]">
                I&apos;m Mayank — a full-stack developer focused on crafting modern websites,
                intelligent applications and thoughtful digital products.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.28}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2.5 bg-[#171717] px-6 py-3.5 font-mono text-xs uppercase tracking-widest text-[#F5F4F0] transition-colors hover:bg-[#C66A45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A45]"
                >
                  <span>Explore my work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 border border-[#171717] bg-transparent px-6 py-3.5 font-mono text-xs uppercase tracking-widest text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F5F4F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A45]"
                >
                  <span>Let&apos;s collaborate</span>
                </Link>
              </div>
            </HeroReveal>
          </div>

          {/* Right: Editorial Portrait / Visual */}
          <div className="lg:col-span-4">
            <HeroReveal delay={0.22}>
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#E3E0D9] bg-[#E3E0D9]">
                <Image
                  src="/images/portrait-editorial.jpg"
                  alt="Mayank — Independent Creative & Full-Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171717]/75 via-[#171717]/20 to-transparent p-5 text-[#F5F4F0]">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/75">
                    India · IST (UTC+5:30)
                  </p>
                  <p className="mt-1 font-serif text-lg">Full-Stack &amp; Creative Engineering</p>
                </div>
              </div>
            </HeroReveal>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 flex items-center justify-between border-t border-[#E3E0D9] pt-6">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#77756F]">
            Selected Case Studies &amp; Engineering
          </span>
          <a
            href="#selected-work"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#171717] hover:text-[#C66A45] transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* SECTION 3: SELECTED WORK */}
      <section
        id="selected-work"
        className="border-t border-[#E3E0D9] bg-[#F5F4F0] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end mb-14">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
                  01 / Selected Work
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl tracking-tight text-[#171717]">
                  Featured Case Studies
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#171717] border-b border-[#171717] pb-1 hover:text-[#C66A45] hover:border-[#C66A45] transition-colors self-start sm:self-auto"
              >
                <span>View all projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <div className="space-y-20 sm:space-y-28">
            {PROJECTS.map((project, index) => {
              const isReversed = index % 2 === 1;
              return (
                <FadeIn key={project.slug} delay={0.05}>
                  <article className="group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <Link
                      href={`/work/${project.slug}`}
                      className={`lg:col-span-7 block border border-[#E3E0D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A45] ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <ProjectVisual
                        slug={project.slug}
                        title={project.title}
                        coverImage={project.coverImage}
                        className={
                          project.aspectRatio === 'portrait'
                            ? 'aspect-[4/4] sm:aspect-[16/11]'
                            : 'aspect-[16/10]'
                        }
                      />
                    </Link>

                    <div
                      className={`lg:col-span-5 space-y-5 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-[#E3E0D9] pb-3 font-mono text-xs text-[#77756F]">
                        <span className="uppercase tracking-widest">
                          {project.primaryCategory}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#171717] group-hover:text-[#C66A45] transition-colors">
                        <Link href={`/work/${project.slug}`}>{project.title}</Link>
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-[#77756F]">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#E3E0D9] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] text-[#171717]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2">
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#171717] hover:text-[#C66A45] transition-colors"
                        >
                          <span>View case study</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: INTRODUCTION (Dark Editorial Section) */}
      <section className="bg-[#171918] text-[#F5F4F0] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <FadeIn className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
                02 / Philosophy
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
                More than just writing code.
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Great software sits at the intersection of clear engineering and deliberate
                design. Every project is approached as a product—not a checklist of features.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono text-xs uppercase tracking-widest text-[#F5F4F0] hover:border-[#C66A45] hover:text-[#C66A45] transition-colors"
                >
                  <span>Read my story</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Solving Real Problems',
                  body: 'Starting with the user workflow and domain constraints before choosing frameworks or patterns.',
                },
                {
                  title: 'Creating Clean UX',
                  body: 'Prioritizing clarity, readable typography, accessible controls, and calm visual hierarchy.',
                },
                {
                  title: 'Building Scalable Apps',
                  body: 'Writing modular TypeScript, validated APIs, and maintainable component architectures.',
                },
                {
                  title: 'Design + Engineering',
                  body: 'Bridging editorial aesthetics with full-stack technical depth from database to browser.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="border border-white/10 bg-white/[0.03] p-6 space-y-2.5"
                >
                  <h3 className="font-serif text-2xl text-[#F5F4F0]">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-white/65">{pillar.body}</p>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 5: CAPABILITIES */}
      <section className="border-t border-[#E3E0D9] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <div className="max-w-2xl mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
                03 / Capabilities
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl tracking-tight text-[#171717]">
                What I can build for you.
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CAPABILITIES.map((cap, idx) => (
              <FadeIn key={cap.number} delay={idx * 0.05}>
                <div className="h-full border border-[#E3E0D9] bg-[#FFFFFF] p-7 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="font-mono text-xs text-[#C66A45]">{cap.number}</span>
                    <h3 className="font-serif text-3xl tracking-tight text-[#171717]">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#77756F]">{cap.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E3E0D9]">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-[#77756F] bg-[#F5F4F0] px-2.5 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: TECHNOLOGY STACK */}
      <section className="border-t border-[#E3E0D9] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="lg:max-w-xs">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
                  04 / Technology Stack
                </p>
                <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#171717]">
                  Core tools &amp; technologies
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5 lg:max-w-3xl">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#E3E0D9] bg-[#F5F4F0] px-4 py-2 font-mono text-xs text-[#171717]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 7: WORKING PROCESS */}
      <section className="border-t border-[#E3E0D9] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <div className="mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
                05 / Process
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl tracking-tight text-[#171717]">
                From concept to production.
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WORKING_PROCESS.map((item, idx) => (
              <FadeIn key={item.step} delay={idx * 0.06}>
                <div className="border-t-2 border-[#171717] pt-5 space-y-3">
                  <span className="font-mono text-xs text-[#C66A45]">{item.step} —</span>
                  <h3 className="font-serif text-2xl text-[#171717]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#77756F]">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CONTACT CTA */}
      <section className="border-t border-[#E3E0D9] bg-[#171918] text-[#F5F4F0] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 text-center">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C66A45]">
              06 / Next Step
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.03] tracking-tight">
              Have an idea? Let&apos;s make it real.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm sm:text-base text-white/70">
              Available for freelance web development, full-stack product builds, and software
              engineering internships.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-[#C66A45] px-7 py-4 font-mono text-xs uppercase tracking-widest text-[#FFFFFF] transition-colors hover:bg-[#b25b38]"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="mailto:hello@mayank.dev"
                className="inline-flex items-center gap-2.5 border border-white/25 px-7 py-4 font-mono text-xs uppercase tracking-widest text-[#F5F4F0] transition-colors hover:border-white"
              >
                <span>hello@mayank.dev</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
