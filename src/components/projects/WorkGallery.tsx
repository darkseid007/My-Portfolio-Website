'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PROJECTS } from '@/data/projects';
import { ProjectCategory } from '@/types';
import { ProjectVisual } from './ProjectVisual';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-stack',
  'SaaS',
  'E-commerce',
  'AI-powered',
  'Frontend',
];

export function WorkGallery() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(activeCategory));

  return (
    <div className="space-y-12">
      {/* Filter Controls */}
      <div
        className="flex flex-wrap items-center gap-2 border-y border-[#E3E0D9] py-4"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A45] ${
                isActive
                  ? 'bg-[#171717] text-[#F5F4F0]'
                  : 'bg-transparent text-[#77756F] hover:text-[#171717] hover:bg-[#FFFFFF]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Asymmetric Grid */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            // Asymmetric editorial spans: 7/5 alternating on desktop
            const colSpan =
              idx % 3 === 0
                ? 'md:col-span-7'
                : idx % 3 === 1
                ? 'md:col-span-5'
                : 'md:col-span-12';

            return (
              <motion.article
                key={project.slug}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex flex-col justify-between border border-[#E3E0D9] bg-[#FFFFFF] ${colSpan}`}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="block overflow-hidden border-b border-[#E3E0D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A45]"
                >
                  <ProjectVisual
                    slug={project.slug}
                    title={project.title}
                    coverImage={project.coverImage}
                    className={
                      colSpan === 'md:col-span-12'
                        ? 'aspect-[16/8]'
                        : 'aspect-[16/11]'
                    }
                  />
                </Link>

                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[#77756F]">
                      <span>{project.primaryCategory}</span>
                      <span>{project.year}</span>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#171717] transition-colors group-hover:text-[#C66A45]">
                      <Link href={`/work/${project.slug}`}>{project.title}</Link>
                    </h2>

                    <p className="text-sm leading-relaxed text-[#77756F]">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#E3E0D9] bg-[#F5F4F0] px-2.5 py-1 font-mono text-[11px] text-[#171717]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#171717] hover:text-[#C66A45] transition-colors"
                    >
                      <span>View project</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
