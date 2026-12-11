import type { Metadata } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mayank.dev'),
  title: {
    default: 'MAYANK.DEV — Independent Creative & Full-Stack Developer',
    template: '%s — MAYANK.DEV',
  },
  description:
    'Portfolio of Mayank, an independent creative full-stack developer crafting modern websites, SaaS dashboards, e-commerce experiences, and AI-powered applications.',
  openGraph: {
    title: 'MAYANK.DEV — Independent Creative & Full-Stack Developer',
    description:
      'I build digital experiences that make ideas impossible to ignore.',
    type: 'website',
    locale: 'en_US',
    siteName: 'MAYANK.DEV',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F4F0] text-[#171717]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
