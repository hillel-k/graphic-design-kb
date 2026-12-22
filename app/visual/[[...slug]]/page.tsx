import { visualSource } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getVisualPageImageUrl, gitConfig } from '@/lib/shared';
import { PageNav } from '@/components/page-nav';
import { ReadingTracker } from '@/components/reading-tracker';

export default async function Page(props: PageProps<'/visual/[[...slug]]'>) {
  const params = await props.params;
  const page = visualSource.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const markdownUrl = `${basePath}/llms.mdx${page.url}.md`;

  return (
    <DocsPage toc={toc} full={page.data.full} footer={{ enabled: false }}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex flex-row gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/visual/${encodeURI(page.path)}`}
        />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(visualSource, page),
          })}
        />
        <ReadingTracker
          url={page.url}
          title={page.data.title}
          pillar="visual"
          trackProgress={page.slugs.length > 0}
        />
      </DocsBody>
      <PageNav />
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return visualSource.generateParams();
}

export async function generateMetadata(
  props: PageProps<'/visual/[[...slug]]'>,
): Promise<Metadata> {
  const params = await props.params;
  const page = visualSource.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      images: getVisualPageImageUrl(page).url,
    },
  };
}
