import type { Messages } from 'next-intl';

export type Project = {
  id: keyof Messages['Projects']['items'];
  year: number;
  tags: string[];
  image: string;
  url?: string;
};

export const displayUrl = (url?: string) => {
  return url?.replace(/^https?:\/\//, '').replace(/\/$/, '');
};

export const projects: Project[] = [
  {
    id: 'ecommerce',
    year: 2024,
    tags: ['Next.js', 'i18n', 'Tailwind CSS', 'Cypress'],
    image: '/projects/ecommerce.jpg',
    url: 'https://buy.signinapp.com/',
  },
  {
    id: 'whitehall-ui',
    year: 2025,
    tags: ['React 19', 'Tailwind CSS', 'Accessibility', 'Storybook'],
    image: '/projects/whitehall-ui.png',
    url: 'https://dawidmakos.github.io/whitehall-ui/',
  },
  {
    id: 'volcanic-docs',
    year: 2022,
    tags: ['Next.js', 'React', 'Contentful', 'Tailwind CSS'],
    image: '/projects/volcanic-docs.png',
  },
  {
    id: 'damyco',
    year: 2026,
    tags: ['Next.js', 'React 19', 'Tailwind CSS', 'next-intl'],
    image: '/projects/damyco.png',
  },
];
