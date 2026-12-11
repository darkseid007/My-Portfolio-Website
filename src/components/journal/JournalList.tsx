'use client';

import { useState } from 'react';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { JournalCategory } from '@/types';
import { ChevronDown, ChevronUp } from 'lucide-react';

const CATEGORIES: JournalCategory[] = [
  'All',
  'Web Development',
  'React',
  'Full-Stack Engineering',
  'AI and Automation',
  'Developer Productivity',
  'Learning Notes',
];

export function JournalList() {
  const [selectedCategory, setSelectedCategory] = useState<JournalCategory>('All');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(JOURNAL_ARTICLES[0].slug);

  const filtered =
    selectedCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 border-y border-[#E3E0D9] py-4">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors ${
                isActive
                  ? 'bg-[#171717] text-[#F5F4F0]'
                  : 'text-[#77756F] hover:text-[#171717] hover:bg-[#FFFFFF]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Articles */}
      {filtered.length === 0 ? (
        <div className="border border-[#E3E0D9] bg-[#FFFFFF] p-10 text-center">
          <p className="font-serif text-2xl text-[#171717]">No articles in this category yet.</p>
          <p className="mt-2 text-sm text-[#77756F]">
            Select &ldquo;All&rdquo; to view all published engineering notes.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map((article) => {
            const isExpanded = expandedSlug === article.slug;
            return (
              <article
                key={article.slug}
                className="border border-[#E3E0D9] bg-[#FFFFFF] p-6 sm:p-8 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest text-[#77756F]">
                  <span className="text-[#C66A45]">{article.category}</span>
                  <span>
                    {article.date} · {article.readingTime}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl text-[#171717]">
                  {article.title}
                </h2>

                <p className="text-base leading-relaxed text-[#77756F]">{article.excerpt}</p>

                <button
                  type="button"
                  onClick={() => setExpandedSlug(isExpanded ? null : article.slug)}
                  aria-expanded={isExpanded}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#171717] hover:text-[#C66A45] transition-colors pt-2"
                >
                  <span>{isExpanded ? 'Collapse article' : 'Read full article'}</span>
                  {isExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-6 border-t border-[#E3E0D9] pt-6 space-y-6">
                    {article.sections.map((sec) => (
                      <div key={sec.heading} className="space-y-3">
                        <h3 className="font-serif text-2xl text-[#171717]">{sec.heading}</h3>
                        {sec.paragraphs.map((p, i) => (
                          <p key={i} className="text-sm sm:text-base leading-relaxed text-[#77756F]">
                            {p}
                          </p>
                        ))}
                        {sec.codeSnippet && (
                          <pre className="overflow-x-auto border border-[#E3E0D9] bg-[#171918] p-4 font-mono text-xs text-[#F5F4F0]">
                            <code>{sec.codeSnippet.code}</code>
                          </pre>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
