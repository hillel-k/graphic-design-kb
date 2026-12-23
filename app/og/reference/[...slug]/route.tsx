import { referenceSource } from '@/lib/source';
import { notFound } from 'next/navigation';
import { generateOGImage } from 'fumadocs-ui/og';
import { appName, getReferencePageImageUrl } from '@/lib/shared';

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<'/og/reference/[...slug]'>) {
  const { slug } = await params;
  const page = referenceSource.getPage(slug.slice(0, -1));
  if (!page) notFound();

  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: `${appName} · Reference`,
  });
}

export function generateStaticParams() {
  return referenceSource.getPages().map((page) => ({
    lang: page.locale,
    slug: getReferencePageImageUrl(page).segments,
  }));
}
