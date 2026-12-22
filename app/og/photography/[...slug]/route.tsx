import { photoSource } from '@/lib/source';
import { notFound } from 'next/navigation';
import { generateOGImage } from 'fumadocs-ui/og';
import { appName, getPhotoPageImageUrl } from '@/lib/shared';

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<'/og/photography/[...slug]'>) {
  const { slug } = await params;
  const page = photoSource.getPage(slug.slice(0, -1));
  if (!page) notFound();

  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: `${appName} · Product Photography`,
  });
}

export function generateStaticParams() {
  return photoSource.getPages().map((page) => ({
    lang: page.locale,
    slug: getPhotoPageImageUrl(page).segments,
  }));
}
