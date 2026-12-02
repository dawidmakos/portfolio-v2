import type { Messages } from 'next-intl';

export type Project = {
  id: keyof Messages['Projects']['items'];
  year: number | string;
  tags: string[];
  image: string;
  card: string;
  url?: string;
  app?: true;
};

export const displayUrl = (url?: string) => {
  return url?.replace(/^https?:\/\//, '').replace(/\/$/, '');
};

export const projects: Project[] = [
  {
    id: 'ecommerce',
    year: 2024,
    tags: ['Next.js', 'i18n', 'Tailwind CSS', 'Cypress'],
    image: '/projects/ecommerce/page.png',
    card: '/projects/ecommerce/card.jpg',
    url: 'https://buy.signinapp.com/',
  },
  {
    id: 'whitehall-ui',
    year: 2025,
    tags: ['React 19', 'Tailwind CSS', 'Accessibility', 'Storybook'],
    image: '/projects/whitehall-ui/page.png',
    card: '/projects/whitehall-ui/card.jpg',
    url: 'https://dawidmakos.github.io/whitehall-ui/',
  },
  {
    id: 'signinapp-website',
    year: '2023 – 2024',
    tags: ['Next.js', 'React', 'Prismic'],
    image: '/projects/signinapp-website/page.png',
    card: '/projects/signinapp-website/card.jpg',
    url: 'https://signinapp.com/',
  },
  {
    id: 'signinapp-kiosk',
    year: '2024 – 2025',
    tags: ['Flutter', 'Dart', 'iOS', 'Android'],
    image: '/projects/signinapp-kiosk/page.png',
    card: '/projects/signinapp-kiosk/card.jpg',
    url: 'https://play.google.com/store/apps/details?id=com.signinapp.kiosk',
    app: true,
  },
  {
    id: 'signinapp-companion',
    year: 2023,
    tags: ['Flutter', 'Dart', 'iOS', 'Android'],
    image: '/projects/signinapp-companion/page.png',
    card: '/projects/signinapp-companion/card.jpg',
    url: 'https://play.google.com/store/apps/details?id=com.signingapp.companion',
    app: true,
  },
  {
    id: 'reed',
    year: 2022,
    tags: ['Next.js', 'React', 'Contentful'],
    image: '/projects/reed/page.png',
    card: '/projects/reed/card.jpg',
    url: 'https://www.reed.com/',
  },
  {
    id: 'volcanic-docs',
    year: 2022,
    tags: ['Next.js', 'React', 'Contentful', 'Tailwind CSS'],
    image: '/projects/volcanic-docs/page.png',
    card: '/projects/volcanic-docs/card.jpg',
  },
  {
    id: 'igus',
    year: '2019 – 2021',
    tags: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'SASS', 'Technical SEO'],
    image: '/projects/igus/page.png',
    card: '/projects/igus/card.jpg',
    url: 'https://www.igus.co.uk/',
  },
  {
    id: 'damyco',
    year: 2026,
    tags: ['Next.js', 'React 19', 'Tailwind CSS', 'next-intl'],
    image: '/projects/damyco/page.png',
    card: '/projects/damyco/card.jpg',
  },
];
