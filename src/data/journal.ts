import { JournalArticle } from '@/types';

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'editorial-typography-in-modern-web-apps',
    title: 'Editorial Typography in Modern Web Applications',
    category: 'Web Development',
    date: 'November 2026',
    readingTime: '5 min read',
    excerpt:
      'Why pairing high-contrast serif display faces with restrained sans-serif body copy and monospace metadata creates immediate visual authority.',
    sections: [
      {
        heading: 'Beyond Default System Grids',
        paragraphs: [
          'Most developer portfolios and SaaS landing pages converge on the same visual rhythm: a centered hero, three rounded feature cards, and a gradient call to action. While functional, this uniformity makes it difficult to communicate craft.',
          'Editorial design borrows from print magazines and architectural monographs. It relies on generous negative space, deliberate typographic scale, and strict alignment rather than decorative shadows or gradients.',
        ],
      },
      {
        heading: 'The Three-Voice Type System',
        paragraphs: [
          'A reliable editorial hierarchy uses three distinct typographic voices: a high-contrast serif (such as Instrument Serif) for expressive headlines, a neutral geometric sans-serif (Geist or Inter) for sustained reading, and a monospace face (Geist Mono) for technical labels, indices, and dates.',
        ],
        codeSnippet: {
          language: 'css',
          code: `/* Tight tracking on display serifs prevents loose word gaps */\n.editorial-display {\n  font-family: var(--font-serif);\n  letter-spacing: -0.025em;\n  line-height: 1.02;\n}`,
        },
      },
      {
        heading: ' Restraint as a Feature',
        paragraphs: [
          'When typography carries the visual weight, color can be used sparingly. A warm alabaster canvas (#F5F4F0) paired with deep charcoal (#171717) and a single terracotta accent (#C66A45) keeps attention on the work itself.',
        ],
      },
    ],
  },
  {
    slug: 'architecting-type-safe-nextjs-forms',
    title: 'Architecting Type-Safe Forms with React Hook Form, Zod, and Route Handlers',
    category: 'Full-Stack Engineering',
    date: 'October 2026',
    readingTime: '6 min read',
    excerpt:
      'Sharing a single Zod validation schema between client-side React Hook Form and server-side Next.js Route Handlers eliminates drift and silent failures.',
    sections: [
      {
        heading: 'The Validation Drift Problem',
        paragraphs: [
          'In many full-stack applications, frontend form validation and backend API validation are written separately. Over time, required fields, length limits, or regex patterns diverge, leading to confusing 400 errors or unvalidated payloads.',
        ],
      },
      {
        heading: 'Single Source of Truth',
        paragraphs: [
          'By defining a Zod schema in a shared lib/validation.ts module, both the browser and the Next.js Route Handler validate against the exact same contract. TypeScript infers the form state type directly from the schema.',
        ],
        codeSnippet: {
          language: 'typescript',
          code: `import { z } from 'zod';\n\nexport const enquirySchema = z.object({\n  name: z.string().min(2, 'Name is required'),\n  email: z.string().email('Valid email required'),\n  projectDescription: z.string().min(20, 'Please share a few details'),\n});`,
        },
      },
      {
        heading: 'Spam Mitigation & Graceful States',
        paragraphs: [
          'Adding a hidden honeypot field and explicit loading, error, and success states ensures that real users receive immediate feedback while automated bots are quietly rejected on the server.',
        ],
      },
    ],
  },
  {
    slug: 'integrating-ai-apis-without-bloating-ux',
    title: 'Integrating AI APIs Without Bloating the User Experience',
    category: 'AI and Automation',
    date: 'September 2026',
    readingTime: '4 min read',
    excerpt:
      'Practical patterns for embedding LLM capabilities into agricultural marketplaces and productivity tools as quiet, contextual assistants.',
    sections: [
      {
        heading: 'AI as Infrastructure, Not a Gimmick',
        paragraphs: [
          'Not every product needs a floating chat bubble. In domain-specific tools like KrishiSetu, users benefit more from structured, contextual assistance—such as summarizing regional crop pricing or translating technical listings—than from an open-ended prompt box.',
        ],
      },
      {
        heading: 'Server-Side Proxy & Structured Outputs',
        paragraphs: [
          'API keys must never reach the client bundle. Routing AI requests through Next.js Route Handlers allows us to enforce rate limits, validate inputs, and request structured JSON responses that render cleanly inside existing UI components.',
        ],
      },
    ],
  },
];
