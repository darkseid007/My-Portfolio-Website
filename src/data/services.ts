import { ServiceItem } from '@/types';

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Website Development',
    tagline: 'Responsive, high-performance business websites.',
    description:
      'Custom-designed editorial and brand websites built with Next.js and Tailwind CSS. Engineered for fast load times, clean SEO structure, and memorable visual hierarchy.',
    deliverables: [
      'Custom responsive UI implementation',
      'Semantic HTML & technical SEO setup',
      'Performance & Core Web Vitals optimization',
      'Deployment & domain configuration',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    idealClient: 'Studios, founders, and growing businesses needing a custom digital presence.',
  },
  {
    number: '02',
    title: 'Full-Stack Web Applications',
    tagline: 'Frontend, backend, database and authentication.',
    description:
      'End-to-end web applications with secure authentication, relational or document databases, and clean REST APIs tailored to your product requirements.',
    deliverables: [
      'Database schema & API architecture',
      'Authentication & role-based access',
      'Interactive client-side state & forms',
      'Server-side validation & error handling',
    ],
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'MongoDB', 'Express.js'],
    idealClient: 'Startups and teams building MVPs or custom internal platforms.',
  },
  {
    number: '03',
    title: 'Landing Pages',
    tagline: 'Conversion-focused landing pages for startups and businesses.',
    description:
      'Focused, high-clarity product and launch pages designed to communicate value within seconds and guide visitors toward a clear action.',
    deliverables: [
      'Editorial copy hierarchy & layout',
      'Interactive product previews & mockups',
      'Validated lead capture / enquiry forms',
      'Mobile-first responsive polish',
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
    idealClient: 'Early-stage startups launching a new product or validating an idea.',
  },
  {
    number: '04',
    title: 'SaaS Development',
    tagline: 'Dashboards, admin panels and productivity platforms.',
    description:
      'Data-dense, calm interfaces for SaaS products—featuring interactive charts, filterable tables, workflow automation, and responsive mobile views.',
    deliverables: [
      'Design system & reusable component library',
      'Interactive data visualization & tables',
      'Multi-view dashboard navigation',
      'API integration & state management',
    ],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'REST APIs'],
    idealClient: 'SaaS founders needing a cohesive frontend and full-stack product build.',
  },
  {
    number: '05',
    title: 'AI Integration',
    tagline: 'Integrating AI APIs into practical applications.',
    description:
      'Thoughtful integration of modern AI APIs into existing or new web applications—focused on summarization, search, classification, and workflow automation.',
    deliverables: [
      'Secure server-side AI API proxy',
      'Structured output & prompt engineering',
      'Streaming or async UI feedback states',
      'Input validation & cost-conscious guards',
    ],
    technologies: ['AI APIs', 'Next.js Route Handlers', 'TypeScript', 'Node.js'],
    idealClient: 'Teams looking to add practical AI capabilities without overcomplicating UX.',
  },
];
