import { ProjectItem } from '@/types';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'krishisetu',
    title: 'KrishiSetu',
    subtitle: 'Connecting farmers, FPOs and buyers through a smarter agricultural marketplace.',
    category: ['Full-stack', 'AI-powered'],
    primaryCategory: 'Full-stack',
    year: '2026',
    description:
      'An agriculture marketplace and farmer-connect platform enabling direct produce listings, FPO aggregation, regional market discovery, and AI-assisted crop & pricing guidance.',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'REST APIs', 'AI APIs'],
    coverImage: '/images/work-krishisetu.jpg',
    aspectRatio: 'landscape',
    accentColor: '#3B6E4C',
    liveDemoAvailable: true,
  },
  {
    slug: 'finflow',
    title: 'FinFlow',
    subtitle: 'A calm, high-clarity personal finance SaaS dashboard.',
    category: ['SaaS', 'Full-stack', 'Frontend'],
    primaryCategory: 'SaaS',
    year: '2026',
    description:
      'A personal finance and cashflow intelligence platform featuring dark navy and warm white surfaces, interactive income/expense analytics, transaction ledgers, and savings goal tracking.',
    techStack: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'Tailwind CSS', 'Zod'],
    aspectRatio: 'portrait',
    accentColor: '#1B2A4A',
    liveDemoAvailable: true,
  },
  {
    slug: 'forma',
    title: 'FORMA',
    subtitle: 'Editorial luxury fashion e-commerce experience.',
    category: ['E-commerce', 'Frontend'],
    primaryCategory: 'E-commerce',
    year: '2025',
    description:
      'A minimalist fashion storefront built around full-bleed editorial photography, refined typographic hierarchy, interactive collection filtering, product detail views, and a slide-over shopping bag.',
    techStack: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    coverImage: '/images/work-forma.jpg',
    aspectRatio: 'portrait',
    accentColor: '#8C7A6B',
    liveDemoAvailable: true,
  },
  {
    slug: 'nexus',
    title: 'Nexus',
    subtitle: 'Modern SaaS productivity and workflow orchestration.',
    category: ['SaaS', 'AI-powered', 'Full-stack'],
    primaryCategory: 'SaaS',
    year: '2026',
    description:
      'A team productivity and workflow automation workspace combining sprint task boards, real-time analytics, automated triggers, and role-based workspace settings.',
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS', 'AI APIs'],
    aspectRatio: 'wide',
    accentColor: '#C66A45',
    liveDemoAvailable: true,
  },
];
