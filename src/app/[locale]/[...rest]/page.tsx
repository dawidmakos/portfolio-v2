import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

type Props = PageProps<'/[locale]/[...rest]'>;

export const generateStaticParams = () => [{ rest: ['404'] }];

export const generateMetadata = async () => {
  const t = await getTranslations('NotFound');
  return { title: t('metaTitle') };
};

const Missing = async ({ params }: Props) => {
  await params;
  notFound();
};

export default function CatchAllPage(props: Props) {
  return (
    <Suspense>
      <Missing {...props} />
    </Suspense>
  );
}
