export type ProjectCategory =
  | 'All'
  | 'Full-stack'
  | 'SaaS'
  | 'E-commerce'
  | 'AI-powered'
  | 'Frontend';

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>[];
  primaryCategory: Exclude<ProjectCategory, 'All'>;
  year: string;
  description: string;
  techStack: string[];
  coverImage?: string;
  aspectRatio: 'landscape' | 'portrait' | 'square' | 'wide';
  accentColor: string;
  liveDemoAvailable: boolean;
}

export type JournalCategory =
  | 'All'
  | 'Web Development'
  | 'React'
  | 'Full-Stack Engineering'
  | 'AI and Automation'
  | 'Developer Productivity'
  | 'Learning Notes';

export interface JournalArticle {
  slug: string;
  title: string;
  category: Exclude<JournalCategory, 'All'>;
  date: string;
  readingTime: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    codeSnippet?: {
      language: string;
      code: string;
    };
  }[];
}

export interface ServiceItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  idealClient: string;
}

export interface TimelineMilestone {
  period: string;
  title: string;
  organization: string;
  status: 'Completed' | 'In Progress';
  description: string;
  highlights: string[];
}
