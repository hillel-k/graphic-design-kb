import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Callout } from 'fumadocs-ui/components/callout';
import type { MDXComponents } from 'mdx/types';
import type { ImgHTMLAttributes } from 'react';
import { InteractiveChecklist } from './interactive-checklist';
import {
  ColorSwatchPalette,
  OverprintDiagram,
  BleedTrimDiagram,
  FoldMathDiagram,
  PackagingDielineDiagram,
  InDesignGridDiagram,
} from './diagrams';
import {
  NotanSquintDiagram,
  SimultaneousContrastDiagram,
  AcesRolloffDiagram,
  DepthAndGazeDiagram,
  TangentAndPolarityDiagram,
  ValueKeyHistogramDiagram,
  PackshotLightingPlotDiagram,
  ArmatureAndCropDiagram,
  FresnelSpecularDiagram,
  AutomatedQcPipelineDiagram,
  GestaltClosureDiagram,
  AlbersColorInteractionDiagram,
  BrewsterAndOpticsDiagram,
  LayoutGutterAndOOHDiagram,
  MotionStabilityDiagram,
  FiveAxesMiniDiagram,
  EdgeTaxonomyDiagram,
  Rec709AndZoneRulerDiagram,
  SemioticsTriangleDiagram,
  ChromaticRationingDiagram,
  ShapeInterlockDiagram,
  ContrastBudgetDiagram,
  SurroundAdaptationDiagram,
  HapticAndGoboDiagram,
  MultiSkuAlignmentDiagram,
  CampaignPacingDiagram,
  PhotoDeconstructionFigure,
} from './visual-diagrams';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

function prefixSrc(src?: string) {
  if (!src) return src;
  if (src.startsWith('/') && !src.startsWith('//')) {
    return `${basePath}${src}`;
  }
  return src;
}

function MdxImage({ src, alt, className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src={prefixSrc(typeof src === 'string' ? src : undefined)}
      alt={alt || ''}
      loading="lazy"
      className={`my-6 w-full rounded-lg border border-fd-border object-cover ${className || ''}`}
      {...props}
    />
  );
}

export function DocFigure({
  src,
  alt,
  caption,
  credit = 'AI-generated editorial visual · Graphic Design KB',
  aspect = 'video',
}: {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  aspect?: 'video' | 'natural';
}) {
  const imgClassName =
    aspect === 'natural'
      ? 'm-0 block max-h-[460px] w-full bg-fd-muted/25 object-contain'
      : 'm-0 block aspect-video w-full object-cover';

  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <img
        src={prefixSrc(src)}
        alt={alt}
        loading="lazy"
        className={imgClassName}
      />
      {(caption || credit) && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-fd-border bg-fd-muted/40 px-4 py-2.5 text-xs text-fd-muted-foreground">
          {caption && <span className="font-medium text-fd-foreground/85">{caption}</span>}
          {credit && <span className="opacity-75">Credit: {credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Callout,
    InteractiveChecklist,
    img: MdxImage,
    DocFigure,
    ColorSwatchPalette,
    OverprintDiagram,
    BleedTrimDiagram,
    FoldMathDiagram,
    PackagingDielineDiagram,
    InDesignGridDiagram,
    NotanSquintDiagram,
    SimultaneousContrastDiagram,
    AcesRolloffDiagram,
    DepthAndGazeDiagram,
    TangentAndPolarityDiagram,
    ValueKeyHistogramDiagram,
    PackshotLightingPlotDiagram,
    ArmatureAndCropDiagram,
    FresnelSpecularDiagram,
    AutomatedQcPipelineDiagram,
    GestaltClosureDiagram,
    AlbersColorInteractionDiagram,
    BrewsterAndOpticsDiagram,
    LayoutGutterAndOOHDiagram,
    MotionStabilityDiagram,
    FiveAxesMiniDiagram,
    EdgeTaxonomyDiagram,
    Rec709AndZoneRulerDiagram,
    SemioticsTriangleDiagram,
    ChromaticRationingDiagram,
    ShapeInterlockDiagram,
    ContrastBudgetDiagram,
    SurroundAdaptationDiagram,
    HapticAndGoboDiagram,
    MultiSkuAlignmentDiagram,
    CampaignPacingDiagram,
    PhotoDeconstructionFigure,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
