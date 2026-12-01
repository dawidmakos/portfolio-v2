import { PageTransition } from '@/components/layouts/page-transition';
import { Hero } from '@/features/home/components/hero';

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
    </PageTransition>
  );
}
