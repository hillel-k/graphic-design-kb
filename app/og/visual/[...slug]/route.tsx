import { visualSource } from '@/lib/source';
import { notFound } from 'next/navigation';
import { generateOGImage } from 'fumadocs-ui/og';
import { appName, getVisualPageImageUrl } from '@/lib/shared';

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<'/og/visual/[...slug]'>) {
  const { slug } = await params;
  const page = visualSource.getPage(slug.slice(0, -1));
  if (!page) notFound();

  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: `${appName} · Visual Direction`,
  });
}

export function generateStaticParams() {
  return visualSource.getPages().map((page) => ({
    lang: page.locale,
    slug: getVisualPageImageUrl(page).segments,
  }));
}
