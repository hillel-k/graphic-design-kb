// Analysis views of a picture, computed in the browser from its pixels.

export const OVERLAYS = [
  { id: 'none', label: 'Original' },
  { id: 'values', label: 'Values' },
  { id: 'squint', label: 'Squint' },
  { id: 'notan', label: 'Notan' },
  { id: 'attention', label: 'Attention' },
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
  const channel = (c: number) => {
    const out = new Float32Array(n);
    for (let i = 0; i < n; i++) out[i] = px[i * 4 + c];
    return out;
  };
  const [R, G, B] = [channel(0), channel(1), channel(2)];
  const luma = new Float32Array(n);
  for (let i = 0; i < n; i++) luma[i] = 0.2126 * R[i] + 0.7152 * G[i] + 0.0722 * B[i];
  const short = Math.min(w, h);
  const put = (i: number, r: number, g: number, b: number) => {
    px[i * 4] = r;
    px[i * 4 + 1] = g;
    px[i * 4 + 2] = b;
    px[i * 4 + 3] = 255;
  };

  if (id === 'values') {
    for (let i = 0; i < n; i++) put(i, luma[i], luma[i], luma[i]);
  } else if (id === 'squint') {
    const soft = blur(luma, w, h, Math.max(1, Math.round(short * 0.015)));
    for (let i = 0; i < n; i++) put(i, soft[i], soft[i], soft[i]);
  } else if (id === 'notan') {
    // Three flat tones, the same cuts as the site's squint maps (0.25 and 0.65 of luma).
    const soft = blur(luma, w, h, Math.max(1, Math.round(short * 0.01)));
    for (let i = 0; i < n; i++) {
      const t = soft[i] < 64 ? 26 : soft[i] < 166 ? 118 : 232;
      put(i, t, t, t);
    }
  } else {
    // Rough saliency in the manner of Itti, Koch and Niebur (1998): how much each spot differs from its
    // surroundings in brightness and colour, at two sizes, with a mild pull towards the centre.
    // Contrast only: it knows nothing about faces, words or what the viewer is looking for.
    const rg = R.map((v, i) => v - G[i]);
    const by = B.map((v, i) => v - (R[i] + G[i]) / 2);
    const raw = new Float32Array(n);
    const size = (f: number) => Math.max(1, Math.round(short * f));
    for (const c of [luma, rg, by]) {
      const centre = blur(c, w, h, size(0.006));
      for (const around of [size(0.04), size(0.12)]) {
        const wide = blur(c, w, h, around);
        for (let i = 0; i < n; i++) raw[i] += Math.abs(centre[i] - wide[i]);
      }
    }
    const s = blur(raw, w, h, size(0.035));
    for (let i = 0; i < n; i++) {
      const dx = (i % w) / w - 0.5;
      const dy = Math.floor(i / w) / h - 0.5;
      s[i] *= Math.exp(-(dx * dx + dy * dy) * 1.5);
    }
    let max = 1;
    for (let i = 0; i < n; i++) if (s[i] > max) max = s[i];
    for (let i = 0; i < n; i++) {
      const t = Math.min(1, Math.max(0, (s[i] / max - 0.3) / 0.6));
      const base = luma[i] * 0.4;
      // cool parts stay dim grey; the strongest go orange, then yellow
      put(i, base + (255 - base) * t, base + (230 * t - base) * t, base * (1 - t));
    }
  }
  ctx.putImageData(data, 0, 0);
  return canvas.toDataURL('image/jpeg', 0.9);
}
