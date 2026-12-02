import type { Messages } from 'next-intl';
import type { ToolName } from './toolkit-icons';

export const photo = '/about/dawid-cutout.png';

export const currently = {
  company: 'NEC Software Solutions',
  location: 'Remote',
};

export const education = {
  degree: 'Computing & IT (Computer Science) · BSc (Hons)',
  school: 'The Open University',
};

export const clearance = 'SC, NPPV3';

export const socials = {
  github: {
    label: 'GitHub',
    href: 'https://github.com/dawidmakos',
    icon: [
      'M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5',
    ],
  },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dawid-makos-743327134/',
    icon: [
      'M8 11v5',
      'M8 8v.01',
      'M12 16v-5',
      'M16 16v-3a2 2 0 1 0 -4 0',
      'M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10',
    ],
  },
  instagram: {
    label: 'Instagram',
    href: 'https://www.instagram.com/damyco_',
    icon: [
      'M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10',
      'M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 0 0 -7 0',
      'M17 7v.01',
    ],
  },
};

export type Job = {
  id: keyof Messages['About']['experience'];
  company: string;
  kind: 'product' | 'engineering';
  start: string;
  end?: string;
};

export const experience: Job[] = [
  {
    id: 'igus',
    company: 'igus UK',
    kind: 'product',
    start: '2019-09',
    end: '2021-08',
  },
  {
    id: 'doterra',
    company: 'doTERRA',
    kind: 'product',
    start: '2021-08',
    end: '2022-02',
  },
  {
    id: 'reed',
    company: 'Reed',
    kind: 'product',
    start: '2022-03',
    end: '2022-07',
  },
  {
    id: 'signInApp',
    company: 'Sign In App',
    kind: 'engineering',
    start: '2022-08',
    end: '2025-12',
  },
  {
    id: 'nec',
    company: 'NEC Software Solutions',
    kind: 'engineering',
    start: '2025-12',
  },
];

export const toolkit = [
  {
    group: 'core',
    items: [
      'TypeScript',
      'JavaScript',
      'HTML',
      'CSS',
      'React',
      'Next.js',
      'Vue / Nuxt',
      'Flutter (Dart)',
      'React Native (Expo)',
    ],
  },
  {
    group: 'ui',
    items: [
      'Tailwind CSS',
      'Radix UI',
      'Base UI',
      'GOV.UK Design System',
      'Storybook',
      'Motion',
      'Figma',
    ],
  },
  {
    group: 'data',
    items: [
      'TanStack',
      'React Hook Form',
      'Zod',
      'Node.js',
      'AdonisJS',
      'MongoDB',
      'GraphQL',
    ],
  },
  {
    group: 'content',
    items: [
      'Payload CMS',
      'Sanity',
      'Contentful',
      'Prismic',
      'Strapi',
      'WordPress',
      'i18n',
    ],
  },
  {
    group: 'testing',
    items: ['Playwright', 'Cypress', 'Jest', 'Accessibility (WCAG)'],
  },
  {
    group: 'marketing',
    items: [
      'HubSpot',
      'Google Analytics',
      'Technical SEO',
      'Looker Studio',
      'Hotjar',
      'Microsoft Clarity',
    ],
  },
] as const;

export const everyday: ToolName[] = [
  'TypeScript',
  'React',
  'Next.js',
  'Radix UI',
  'Base UI',
  'React Hook Form',
  'Zod',
  'Motion',
  'Figma',
  'Node.js',
  'Cypress',
  'Playwright',
];
