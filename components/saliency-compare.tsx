'use client';

import React from 'react';
import { VisualDiagramFrame } from './visual-diagrams';
import { Choice } from './controls';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

const IMAGES: Record<string, { label: string; src: string; w: number; h: number; simple?: string }> = {
  porthole: { label: 'Cartier', src: '/images/visual/ex/cartier-porthole.jpg', w: 800, h: 1000, simple: '/images/visual/saliency/porthole-saliency.png' },
  opium: { label: 'YSL Black Opium', src: '/images/visual/ex/ysl-black-opium.jpg', w: 800, h: 450, simple: '/images/visual/saliency/opium-saliency.png' },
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
  return (
    <VisualDiagramFrame title="Same picture, three attention models: one historical, two trained" subtitle="Switch between the original and what each model predicts. Bright = more likely to be looked at." defaultMobileZoom="fit" wideSvgMode={false}>
      <Choice wrap className="mb-2" options={Object.entries(IMAGES).map(([k, v]) => [k as keyof typeof IMAGES, v.label] as const)} value={img} onChange={setImg} />
      <div className="relative mx-auto w-full overflow-hidden rounded-lg border border-fd-border" style={{ aspectRatio: `${I.w} / ${I.h}`, maxWidth: 520 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {m === 'simple' && /* eslint-disable-next-line @next/next/no-img-element */ <img src={`${BASE}${I.src}`} alt="" className="absolute inset-0 h-full w-full" />}
        <img src={`${BASE}${src}`} alt={`${I.label}: ${m}`} className="absolute inset-0 h-full w-full" />
      </div>
      <Choice wrap className="mt-2" options={avail.map((x) => [x.id, x.label] as const)} value={m} onChange={setModel} />
      <p className="mt-2 rounded-lg border border-fd-border bg-fd-muted/40 p-2.5 text-[12px] leading-snug text-fd-foreground">{MODELS.find((x) => x.id === m)?.note}</p>
    </VisualDiagramFrame>
  );
}
