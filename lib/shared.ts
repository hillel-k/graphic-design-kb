import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Graphic Design KB';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const visualRoute = '/visual';
export const visualImageRoute = '/og/visual';

export const gitConfig = {
  user: 'hillel-k',
  repo: 'graphic-design-kb',
  branch: 'main',
};

const getDocsImageUrl = createGetUrl(docsImageRoute);
const getVisualImageUrl = createGetUrl(visualImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getDocsImageUrl(segments, page.locale) };
}

export function getVisualPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getVisualImageUrl(segments, page.locale) };
}
