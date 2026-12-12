export const site = {
  name: 'Zain Saeed Mughal',
  firstName: 'Zain',
  lastName: 'Saeed',
  heroSubname: 'Mughal',
  urduName: 'زین سعید',
  handle: 'zain-saeed-mughal',
  brand: 'zainsaeed.dev',
  email: 'zainsaeedmughal4@gmail.com',
  phone: '+92 346 5444 693',
  location: 'Islamabad, Pakistan',
  timeZone: 'Asia/Karachi',
  timeZoneLabel: 'PKT',
  url: 'https://zainsaeedmughal.dev',
  tagline:
    'Full-stack developer with 1+ year in production - shipping live web and Flutter products end to end at Balitech.',
  roles: [
    'Full Stack Developer @ Balitech',
    'Flutter Developer',
    '6+ Live Products Shipped',
    'Open to Work',
  ],
} as const;

export type SocialKey = 'github' | 'linkedin' | 'instagram' | 'source';

export const socials: Record<SocialKey, { label: string; href: string }> = {
  github: { label: 'GitHub', href: 'https://github.com/zain-saeed-mughal' },
  linkedin: { label: 'LinkedIn', href: 'https://linkedin.com/in/zain-saeed-mughal' },
  instagram: { label: 'Instagram', href: 'https://linkedin.com/in/zain-saeed-mughal' },
  source: { label: 'Source Code', href: 'https://github.com/zain-saeed-mughal' },
};

export const socialList: Array<{ label: string; href: string }> = [
  socials.linkedin,
  socials.github,
  socials.source,
];

export const navLinks = [
  { name: 'Home', href: '/#top', menuOnly: true },
  { name: 'About', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Work', href: '/#projects' },
  { name: 'Contact', href: '/#contact' },
] as const;