import type { Messages } from 'next-intl';

export type Project = {
  id: keyof Messages['Projects']['items'];
  year: number | string;
  tags: string[];
  image: string;
  light?: string;
  url?: string;
  app?: true;
};

export const displayUrl = (url?: string) => {
  return url?.replace(/^https?:\/\//, '').replace(/\/$/, '');
};

export const screenshotSizes = '(min-width: 1024px) 800px, 90vw';

export const morph = { nav: 'morph', default: 'none' };

type Screenshot = { src: string; theme: string; loading: 'eager' | 'lazy' };

export const screenshots = ({ image, light }: Project): Screenshot[] => {
  return light
    ? [
        { src: image, theme: 'hidden dark:block', loading: 'eager' },
        { src: light, theme: 'dark:hidden', loading: 'lazy' },
      ]
    : [{ src: image, theme: '', loading: 'eager' }];
};

export const projects: Project[] = [
  {
    id: 'damyco',
    year: 2026,
    tags: ['Next.js', 'React 19', 'Tailwind CSS', 'next-intl'],
    image: '/projects/damyco/page.png',
    light: '/projects/damyco/page-light.png',
  },
  {
    id: 'ecommerce',
    year: 2024,
    tags: ['Next.js', 'i18n', 'Tailwind CSS', 'Cypress'],
    image: '/projects/ecommerce/page.png',
    url: 'https://buy.signinapp.com/',
  },
  {
    id: 'whitehall-ui',
    year: 2026,
    tags: ['React 19', 'Tailwind CSS', 'Accessibility', 'Storybook'],
    image: '/projects/whitehall-ui/page.png',
    url: 'https://dawidmakos.github.io/whitehall-ui/',
  },
  {
    id: 'arit',
    year: '2025 – 2026',
    tags: ['Next.js', 'React 19', 'TypeScript', 'TanStack Query', 'Playwright'],
    image: '/projects/arit/page.png',
  },
  {
    id: 'signinapp-website',
    year: '2023 – 2024',
    tags: ['Next.js', 'React', 'Prismic'],
    image: '/projects/signinapp-website/page.png',
    url: 'https://signinapp.com/',
  },
  {
    id: 'signinapp-kiosk',
    year: '2024 – 2025',
    tags: ['Flutter', 'Dart', 'iOS', 'Android'],
    image: '/projects/signinapp-kiosk/page.png',
    url: 'https://play.google.com/store/apps/details?id=com.signinapp.kiosk',
    app: true,
  },
  {
    id: 'signinapp-companion',
    year: 2023,
    tags: ['Flutter', 'Dart', 'iOS', 'Android'],
    image: '/projects/signinapp-companion/page.png',
    url: 'https://play.google.com/store/apps/details?id=com.signingapp.companion',
    app: true,
  },
  {
    id: 'reed',
    year: 2022,
    tags: ['Next.js', 'React', 'Contentful'],
    image: '/projects/reed/page.png',
    url: 'https://www.reed.com/',
  },
  {
    id: 'volcanic-docs',
    year: 2022,
    tags: ['Next.js', 'React', 'Contentful', 'Tailwind CSS'],
    image: '/projects/volcanic-docs/page.png',
  },
  {
    id: 'igus',
    year: '2019 – 2021',
    tags: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'SASS', 'Technical SEO'],
    image: '/projects/igus/page.png',
    url: 'https://www.igus.co.uk/',
  },
  {
    id: 'mrz-checker',
    year: 2019,
    tags: ['Vue 3', 'Tailwind CSS', 'Reka UI', 'Vite', 'Accessibility'],
    image: '/projects/mrz-checker/page.png',
    url: 'https://mrz-checker.vercel.app/',
  },
  {
    id: 'order-hall',
    year: 2026,
    tags: ['Next.js', 'Tailwind CSS', 'Base UI', 'Zod', 'GitHub Actions'],
    image: '/projects/order-hall/page.png',
    url: 'https://tauri-legion.vercel.app/',
  },
  {
    id: 'dojo',
    year: 2025,
    tags: ['Next.js', 'Payload CMS', 'MongoDB', 'Vercel Blob', 'Sanity'],
    image: '/projects/dojo/page.png',
    url: 'https://tm470-project.vercel.app/',
  },
  {
    id: 'cardamom',
    year: 2026,
    tags: [
      'React 19',
      'AdonisJS',
      'PostgreSQL',
      'TanStack Query',
      'Tailwind CSS',
    ],
    image: '/projects/cardamom/page.png',
    url: 'https://cardamom-beryl.vercel.app/',
  },
];

const endYear = ({ year }: Project) => Number(String(year).slice(-4));

projects.sort((a, b) => endYear(b) - endYear(a));
