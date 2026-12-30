// Analysis views of a picture, computed in the browser from its pixels.

export const OVERLAYS = [
  { id: 'none', label: 'Original' },
  { id: 'values', label: 'Values' },
  { id: 'squint', label: 'Squint' },
  { id: 'notan', label: 'Notan' },
  { id: 'falsecolor', label: 'False colour' },
] as const;

/** Light bands of the false-colour view, in nits on a 100-nit SDR display (gamma 2.4). */
export const NITS_BANDS = [
  { label: '< 0.5', below: 0.5, rgb: [24, 24, 60] },
  { label: '0.5–2', below: 2, rgb: [37, 60, 140] },
  { label: '2–10', below: 10, rgb: [40, 140, 170] },
  { label: '10–30', below: 30, rgb: [90, 180, 90] },
  { label: '30–60', below: 60, rgb: [230, 200, 60] },
  { label: '60–90', below: 90, rgb: [240, 130, 50] },
  { label: '> 90', below: Infinity, rgb: [235, 60, 60] },
] as const;

export type OverlayId = (typeof OVERLAYS)[number]['id'];

/** Box blur run three times, close to a Gaussian. Works on one channel. */
function blur(src: Float32Array, w: number, h: number, r: number) {
  let a = Float32Array.from(src);
  let b = new Float32Array(src.length);
  const pass = (len: number, lines: number, step: number, next: number) => {
    for (let l = 0; l < lines; l++) {
      const at = (i: number) => a[l * next + Math.min(len - 1, Math.max(0, i)) * step];
      let sum = 0;
      for (let i = -r; i <= r; i++) sum += at(i);
      for (let i = 0; i < len; i++) {
        b[l * next + i * step] = sum / (2 * r + 1);
        sum += at(i + r + 1) - at(i - r);
      }
    }
    [a, b] = [b, a];
  };
  for (let k = 0; k < 3; k++) {
    pass(w, h, 1, w);
    pass(h, w, w, 1);
  }
  return a;
}

/** A data URL of the picture seen through one view. */
export function renderOverlay(img: HTMLImageElement, id: Exclude<OverlayId, 'none'>): string {
  const k = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * k));
  const h = Math.max(1, Math.round(img.naturalHeight * k));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h);
  const px = data.data;
  const n = w * h;
  const luma = new Float32Array(n);
  for (let i = 0; i < n; i++) luma[i] = 0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2];
  const short = Math.min(w, h);
  const put = (i: number, r: number, g: number, b: number) => {
    px[i * 4] = r;
    px[i * 4 + 1] = g;
    px[i * 4 + 2] = b;
    px[i * 4 + 3] = 255;
  };

  if (id === 'falsecolor') {
    const linear = Float32Array.from({ length: 256 }, (_, v) => Math.pow(v / 255, 2.4));
    for (let i = 0; i < n; i++) {
      const nits = 100 * (0.2126 * linear[px[i * 4]] + 0.7152 * linear[px[i * 4 + 1]] + 0.0722 * linear[px[i * 4 + 2]]);
      const [r, g, b] = NITS_BANDS.find((band) => nits < band.below)!.rgb;
      put(i, r, g, b);
    }
  } else if (id === 'values') {
    for (let i = 0; i < n; i++) put(i, luma[i], luma[i], luma[i]);
  } else if (id === 'squint') {
    const soft = blur(luma, w, h, Math.max(1, Math.round(short * 0.015)));
    for (let i = 0; i < n; i++) put(i, soft[i], soft[i], soft[i]);
  } else {
    // Three flat tones, the same cuts as the site's squint maps (0.25 and 0.65 of luma).
    const soft = blur(luma, w, h, Math.max(1, Math.round(short * 0.01)));
    for (let i = 0; i < n; i++) {
      const t = soft[i] < 64 ? 26 : soft[i] < 166 ? 118 : 232;
      put(i, t, t, t);
    }
  }
  ctx.putImageData(data, 0, 0);
  return canvas.toDataURL('image/jpeg', 0.9);
}
