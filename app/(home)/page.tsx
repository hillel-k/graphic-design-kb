import { photoSource, source, visualSource } from '@/lib/source';
import { HomeHub } from '@/components/home-hub';

export default function HomePage() {
  const printUrls = source
    .getPages()
    .filter((page) => page.slugs.length > 0)
    .map((page) => page.url);

  const visualUrls = visualSource
    .getPages()
    .filter((page) => page.slugs.length > 0)
    .map((page) => page.url);

  const photoUrls = photoSource
    .getPages()
    .filter((page) => page.slugs.length > 0)
    .map((page) => page.url);

  return <HomeHub printUrls={printUrls} visualUrls={visualUrls} photoUrls={photoUrls} />;
}
