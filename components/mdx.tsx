import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Callout } from 'fumadocs-ui/components/callout';
import type { MDXComponents } from 'mdx/types';
import type { ImgHTMLAttributes } from 'react';
import { InteractiveChecklist } from './interactive-checklist';
import { ZoomableFigure, ZoomableImage } from './lightbox';
import { Shots } from './visual-library';
import { Campaigns } from '@/components/campaigns';
import { BrandCards } from '@/components/brand-cards';
import { AllLibrary } from '@/components/all-library';
import { ReferenceHub } from '@/components/reference-hub';
import { SocialByBrand, SocialWords } from '@/components/social-by-brand';
import { VideoShots } from './visual-videos';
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
  DeltaLPlainDiagram,
} from './visual-diagrams';
import {
  PanofskyLevelsDiagram,
  PanofskyReadingExampleDiagram,
  PanofskyLoopDiagram,
} from './panofsky-diagrams';
import {
  VisualForcesDiagram,
  TypeImageModesDiagram,
  BrandCodeTiersDiagram,
  DistinctivenessGridDiagram,
} from './image-construction-diagrams';
import { GuerlainConstructionPlate } from './guerlain-plate';
import { GuerlainSlice } from './guerlain-slices';
import { GlossaryTerm } from './glossary-term';
import { SameOrDifferent, PolarityPair, LumaPair, ClassifyKey, GazeGuess } from './demos-a';
import { CampaignShorts } from './social-posts';
import { PlateRow, SquintSlider, ThreeSizes, GreyImage, TapSpots } from './demos-b';
import { PickReveal, SortChips, RankGuess, HueBars } from './demos-c1';
import { ChoiceQuiz, BeforeAfter, WeightGuess } from './demos-c2';
import { SaliencyCompare } from './saliency-compare';
import { PageQuiz } from './page-quiz';
import { GuessReveal, DisplayPipelineDiagram, GamutDiagram, CodeToLightDiagram, PackshotLumaStrip, LumaHistogramDiagram, RealImageRow, SpotMeter, LightTimesReflectance, SaturatedChips, WorkProbe } from './luminance-diagrams';

import { DecisionPath, ThreeReflections, FamilyOfAnglesLab, ShadowSizeLab, ShapeLightPlan, GoboPlan, LiquidCard, RoundMetal, BoxFamilies, TextureRake } from './photo-diagrams';
import { GlassLab } from './glass-lab';
import { GlassBasics } from './glass-basics';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

function prefixSrc(src?: string) {
  if (!src) return src;
  if (src.startsWith('/') && !src.startsWith('//')) {
    return `${basePath}${src}`;
  }
  return src;
}

function MdxImage({ src, alt, className }: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <ZoomableImage
      src={prefixSrc(typeof src === 'string' ? src : undefined)}
      alt={alt}
      className={className}
    />
  );
}

export function DocFigure({
  src,
  alt,
  caption,
  credit = 'AI-generated editorial visual · Graphic Design KB',
  aspect = 'video',
  variants,
}: {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  aspect?: 'video' | 'natural';
  variants?: string[];
}) {
  return (
    <ZoomableFigure
      src={prefixSrc(src) || src}
      variants={variants?.map((v) => prefixSrc(v) || v)}
      alt={alt}
      caption={caption}
      credit={credit}
      aspect={aspect}
    />
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Callout,
    InteractiveChecklist,
    img: MdxImage,
    DocFigure,
    Shots,
    VideoShots,
    Campaigns,
    BrandCards,
    AllLibrary,
    ReferenceHub,
    SocialByBrand,
    SocialWords,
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
    DeltaLPlainDiagram,
    PanofskyLevelsDiagram,
    PanofskyReadingExampleDiagram,
    PanofskyLoopDiagram,
    VisualForcesDiagram,
    TypeImageModesDiagram,
    BrandCodeTiersDiagram,
    DistinctivenessGridDiagram,
    GuerlainConstructionPlate,
    GuerlainSlice,
    GlossaryTerm,
    GuessReveal,
    SameOrDifferent,
    PolarityPair,
    LumaPair,
    ClassifyKey,
    GazeGuess,
    PlateRow,
    CampaignShorts,
    SquintSlider,
    ThreeSizes,
    GreyImage,
    TapSpots,
    PickReveal,
    SortChips,
    RankGuess,
    HueBars,
    ChoiceQuiz,
    BeforeAfter,
    WeightGuess,
    SaliencyCompare,
    PageQuiz,
    DisplayPipelineDiagram,
    GamutDiagram,
    CodeToLightDiagram,
    PackshotLumaStrip,
    LumaHistogramDiagram,
    RealImageRow,
    SpotMeter,
    LightTimesReflectance,
    WorkProbe,
    SaturatedChips,
    GlassLab,
    GlassBasics,
    DecisionPath, ThreeReflections, FamilyOfAnglesLab, ShadowSizeLab, ShapeLightPlan, GoboPlan, LiquidCard, RoundMetal, BoxFamilies, TextureRake,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
