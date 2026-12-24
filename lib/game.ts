import pictures from './game-pictures.json';

/** Shared by the training games: the picture pool and the sums that give the right answers. */

export type GamePicture = { src: string; credit: string; page?: string };
export const PICTURES = pictures as GamePicture[];

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const LIN = Array.from({ length: 256 }, (_, v) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});
/** CIE L* (0 to 100) from relative luminance (0 to 1). */
export const lstar = (Y: number) => (Y <= 216 / 24389 ? (Y * 24389) / 27 : 116 * Math.cbrt(Y) - 16);
/** Relative luminance back to an sRGB channel value. */
export const encode = (Y: number) => Math.round(255 * (Y <= 0.0031308 ? Y * 12.92 : 1.055 * Y ** (1 / 2.4) - 0.055));

/** Draw a picture at up to maxWidth and give back its canvas and pixels. */
export async function loadPixels(src: string, maxWidth = 900) {
  const img = new Image();
  img.src = `${BASE}${src}`;
  await img.decode();
  const w = Math.min(maxWidth, img.naturalWidth);
  const h = Math.round((img.naturalHeight * w) / img.naturalWidth);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, w, h);
  return { w, h, canvas, ctx, data: ctx.getImageData(0, 0, w, h) };
}

/** Set aside for the checkpoint and never used in training, so it stays a fair test. */
export const CHECKPOINT = PICTURES.flatMap((p, i) => (p.page ? [i] : [])).filter((_, k) => k % 8 === 3).slice(0, 14);

const SEEN = 'game-seen-pictures-v1';

/** Every picture in random order, the ones not shown lately first. Call markSeen with those you use. */
export function freshOrder(): number[] {
  let seen: string[] = [];
  try {
    seen = JSON.parse(localStorage.getItem(SEEN) || '[]');
  } catch {}
  const at = new Map(seen.map((s, k) => [s, k]));
  return PICTURES.map((p, i) => ({ i, age: at.get(p.src) ?? -1, r: Math.random() }))
    .filter((x) => !CHECKPOINT.includes(x.i))
    .sort((a, b) => a.age - b.age || a.r - b.r)
    .map((x) => x.i);
}

export function markSeen(indices: number[]) {
  try {
    const srcs = indices.map((i) => PICTURES[i].src);
    const before: string[] = JSON.parse(localStorage.getItem(SEEN) || '[]');
    localStorage.setItem(SEEN, JSON.stringify([...before.filter((s) => !srcs.includes(s)), ...srcs].slice(-(PICTURES.length - 20))));
  } catch {}
}
