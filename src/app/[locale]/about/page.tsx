import { PageTransition } from '@/components/layouts/page-transition';
import { About } from '@/features/about/components/about';

export default function AboutPage() {
  return (
    <PageTransition>
      <About />
    </PageTransition>
  );
}
