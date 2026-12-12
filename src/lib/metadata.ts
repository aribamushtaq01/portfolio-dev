import { Metadata } from 'next';
import { site } from '@/lib/site';

export const siteMetadata: Metadata = {
  title: {
    default: `${site.name} | Full Stack & Flutter Developer`,
    template: `%s | ${site.name}`,
  },
  description:
    'Zain Saeed is a full-stack and Flutter developer in Islamabad with 1+ year of production experience - React, Next.js, Node, and Flutter from design through VM deployment.',
  keywords: [
    'Zain Saeed',
    'Zain Saeed Mughal',
    'Full Stack Developer',
    'Flutter Developer',
    'Mobile App Developer',
    'React',
    'Next.js',
    'Node.js',
    'TypeScript',
    'Islamabad',
    'Pakistan',
    'Portfolio',
  ],
  authors: [
    {
      name: site.name,
    },
  ],
  creator: site.name,
  metadataBase: new URL(site.url),
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: `${site.name} | Full Stack & Flutter Developer`,
    description: site.tagline,
    url: site.url,
    siteName: `${site.name} Portfolio`,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${site.name} | Full Stack & Flutter Developer`,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | Full Stack & Flutter Developer`,
    description: site.tagline,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};