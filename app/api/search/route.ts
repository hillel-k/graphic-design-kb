import { photoSource, referenceSource, source, visualSource } from '@/lib/source';
import type * as PageTree from 'fumadocs-core/page-tree';
import { createSearchAPI, type AdvancedIndex } from 'fumadocs-core/search/server';

export const revalidate = false;

function collectBreadcrumbs(
  folder: PageTree.Root | PageTree.Folder,
  parents: string[],
  out: Map<string, string[]>,
) {
  const name = typeof folder.name === 'string' && folder.name.length > 0 ? folder.name : null;
  const path = name ? [...parents, name] : parents;

  if ('index' in folder && folder.index && !out.has(folder.index.url)) {
    out.set(folder.index.url, path);
  }

  let current = path;
  for (const node of folder.children) {
    if (node.type === 'separator') {
      const sepName = typeof node.name === 'string' && node.name.length > 0 ? node.name : null;
      current = sepName ? [...path, sepName] : path;
    } else if (node.type === 'folder') {
      collectBreadcrumbs(node, current, out);
    } else if (!out.has(node.url)) {
      out.set(node.url, current);
    }
  }
  return out;
}

async function buildTrackIndexes(
  loaderSource: typeof source | typeof visualSource,
  tag: 'print' | 'visual' | 'photo' | 'ref',
  trackLabel: string,
): Promise<AdvancedIndex[]> {
  const tree = loaderSource.getPageTree();
  const breadcrumbMap = collectBreadcrumbs(tree, [trackLabel], new Map());

  return Promise.all(
    loaderSource.getPages().map(async (page) => {
      const loaded = await page.data.load();
      return {
        id: page.url,
        title: page.data.title,
        description: page.data.description,
        breadcrumbs: breadcrumbMap.get(page.url) ?? [trackLabel],
        tag,
        structuredData: loaded.structuredData,
        url: page.url,
      };
    }),
  );
}

export const { staticGET: GET } = createSearchAPI('advanced', {
  language: 'english',
  indexes: async () => {
    const [printIndexes, visualIndexes, photoIndexes, refIndexes] = await Promise.all([
      buildTrackIndexes(source, 'print', 'Print & Prepress'),
      buildTrackIndexes(visualSource, 'visual', 'Visual Direction'),
      buildTrackIndexes(photoSource, 'photo', 'Product Photography'),
      buildTrackIndexes(referenceSource, 'ref', 'Reference'),
    ]);
    return [...printIndexes, ...visualIndexes, ...photoIndexes, ...refIndexes];
  },
});
