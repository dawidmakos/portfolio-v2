import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { PageTransition } from '@/components/layouts/page-transition';
import { CaseStudy } from '@/features/projects/components/case-study';
import { projects } from '@/features/projects/projects';

type Props = PageProps<'/[locale]/projects/[id]'>;

export const generateStaticParams = () => projects.map(({ id }) => ({ id }));

const ProjectCaseStudy = async ({ params }: Props) => {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();
  return <CaseStudy project={project} />;
};

export default function CaseStudyPage(props: Props) {
  return (
    <PageTransition>
      <Suspense>
        <ProjectCaseStudy {...props} />
      </Suspense>
    </PageTransition>
  );
}
