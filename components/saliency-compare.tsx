'use client';

import React from 'react';
import { VisualDiagramFrame } from './visual-diagrams';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

const IMAGES: Record<string, { label: string; src: string; w: number; h: number; simple?: string }> = {
  porthole: { label: 'Cartier', src: '/images/visual/ex/cartier-porthole.jpg', w: 800, h: 1000, simple: '/images/visual/saliency/porthole-saliency.png' },
  opium: { label: 'YSL Black Opium', src: '/images/visual/ex/ysl-black-opium.jpg', w: 800, h: 450, simple: '/images/visual/saliency/opium-saliency.png' },
  heda: { label: 'Heda, 1635', src: '/images/visual/refs/heda-still-life.jpg', w: 1280, h: 1002, simple: '/images/visual/saliency/heda-saliency.png' },
};

const MODELS: { id: string; label: string; note: string }[] = [
  { id: 'orig', label: 'Original', note: 'The picture with no overlay.' },
  { id: 'msinet', label: 'MSI-Net', note: 'A trained neural network (about 25 million parameters). It learned from recorded human eye movements.' },
  { id: 'unisal', label: 'UNISAL', note: 'A smaller trained network (about 3.7 million parameters), trained for both images and video.' },
  { id: 'simple', label: 'Historical (1998)', note: 'My simplified version of the 1998 Itti-Koch-Niebur model, as in the guess above. Hand-built rules, no training.' },
];

export function SaliencyCompare() {
  const [img, setImg] = React.useState<keyof typeof IMAGES>('porthole');
  const [model, setModel] = React.useState('orig');
  const I = IMAGES[img];
  const avail = MODELS.filter((m) => m.id !== 'simple' || I.simple);
  const m = avail.find((x) => x.id === model) ? model : 'orig';
  const src = m === 'orig' ? I.src : m === 'simple' ? (I.simple as string) : `/images/visual/saliency/${img}-${m}.png`;
  const btn = (on: boolean) => `rounded-md border px-2.5 py-1 text-[11px] font-medium ${on ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background text-fd-muted-foreground'}`;
  return (
    <VisualDiagramFrame title="Same picture, three attention models: one historical, two trained" subtitle="Switch between the original and what each model predicts. Bright = more likely to be looked at." defaultMobileZoom="fit" wideSvgMode={false}>
      <div className="mb-2 flex flex-wrap gap-1.5">
        {Object.entries(IMAGES).map(([k, v]) => (
          <button key={k} type="button" aria-pressed={img === k} onClick={() => setImg(k as keyof typeof IMAGES)} className={btn(img === k)}>{v.label}</button>
        ))}
      </div>
      <div className="relative mx-auto w-full overflow-hidden rounded-lg border border-fd-border" style={{ aspectRatio: `${I.w} / ${I.h}`, maxWidth: 520 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {m === 'simple' && /* eslint-disable-next-line @next/next/no-img-element */ <img src={`${BASE}${I.src}`} alt="" className="absolute inset-0 h-full w-full" />}
        <img src={`${BASE}${src}`} alt={`${I.label}: ${m}`} className="absolute inset-0 h-full w-full" />
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {avail.map((x) => (
          <button key={x.id} type="button" aria-pressed={m === x.id} onClick={() => setModel(x.id)} className={btn(m === x.id)}>{x.label}</button>
        ))}
      </div>
      <p className="mt-2 rounded-lg border border-fd-border bg-fd-muted/40 p-2.5 text-[12px] leading-snug text-fd-foreground">{MODELS.find((x) => x.id === m)?.note}</p>
    </VisualDiagramFrame>
  );
}
