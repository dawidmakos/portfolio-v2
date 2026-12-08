import { notFound } from 'next/navigation';
import { Suspense } from 'react';

export { generateMetadata } from '../not-found';

type Props = PageProps<'/[locale]/[...rest]'>;

export const generateStaticParams = () => [{ rest: ['404'] }];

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
