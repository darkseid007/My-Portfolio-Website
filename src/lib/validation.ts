import { z } from 'zod';

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(100),
  email: z.string().trim().email('Please enter a valid email address.'),
  company: z.string().trim().max(100).optional().or(z.literal('')),
  projectType: z.enum([
    'Website Development',
    'Full-Stack Web Application',
    'Landing Page',
    'SaaS Development',
    'AI Integration',
    'Internship / Role',
    'Other',
  ]),
  estimatedBudget: z.enum([
    'Under $1,000',
    '$1,000 – $3,000',
    '$3,000 – $7,000',
    '$7,000+',
    'Not applicable / Discussing role',
  ]),
  expectedTimeline: z.enum([
    '2–4 weeks',
    '1–2 months',
    '2–3 months',
    'Flexible',
  ]),
  projectDescription: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters about your project or opportunity.')
    .max(2000),
  website: z.string().max(0).optional(), // Honeypot field for spam mitigation
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
