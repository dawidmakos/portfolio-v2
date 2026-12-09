import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { PageTransition } from '@/components/layouts/page-transition';
import { CaseStudy } from '@/features/projects/components/case-study';
import { projects } from '@/features/projects/projects';
import { pageMetadata } from '@/site';

type Props = PageProps<'/[locale]/projects/[id]'>;

export const generateStaticParams = () => projects.map(({ id }) => ({ id }));

const getProject = async ({ params }: Props) => {
  const { id } = await params;
  return projects.find((p) => p.id === id) ?? notFound();
};

export const generateMetadata = async (props: Props) => {
  const { id, image } = await getProject(props);
  const t = await getTranslations('Projects');
  return pageMetadata({
    href: `/projects/${id}`,
    title: t(`items.${id}.title`),
    description: t(`items.${id}.description`),
    image,
  });
};

const ProjectCaseStudy = async (props: Props) => {
  const project = await getProject(props);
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
