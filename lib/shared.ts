import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Graphic Design KB';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const visualRoute = '/visual';
export const visualImageRoute = '/og/visual';

export const photoRoute = '/photography';
export const photoImageRoute = '/og/photography';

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

const getPhotoImageUrl = createGetUrl(photoImageRoute);

export function getPhotoPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getPhotoImageUrl(segments, page.locale) };
}

export const referenceRoute = '/reference';
export const referenceImageRoute = '/og/reference';
const getReferenceImageUrl = createGetUrl(referenceImageRoute);

export function getReferencePageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getReferenceImageUrl(segments, page.locale) };
}
