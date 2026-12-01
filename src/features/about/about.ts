import type { Messages } from 'next-intl';
import type { ToolName } from './toolkit-icons';

export const photo = '/about/dawid.png';

export const currently = {
  company: 'NEC Software Solutions',
  location: 'Remote',
};

export const education = {
  degree: 'Computing & IT (Computer Science) · BSc (Hons)',
  school: 'The Open University',
};

export const clearance = 'SC, NPPV3';

export const links = [
  { label: 'GitHub', href: 'https://github.com/dawidmakos' },
];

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
