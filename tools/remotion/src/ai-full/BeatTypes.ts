import { BrandKey } from './BrandLogos';

export type TransitionKind = 'fade' | 'slideup' | 'slideleft' | 'smoothup';

export interface BarItem {
  label: string;
  valueLabel: string;
  heightPct: number; // 10 - 100
  palette: 'indigo' | 'amber' | 'crimson' | 'emerald' | 'purple' | 'steel';
}

export interface LinePoint {
  label: string;
  value: number; // normalized 0..100 for plot Y
  tag: string;
  highlight?: 'green' | 'red' | 'amber' | 'cobalt';
}

export interface TickerCard {
  brand?: BrandKey;
  title: string;
  value: string;
  sub?: string;
  tone: 'red' | 'green' | 'amber' | 'cobalt' | 'neutral';
}

export interface CheckItem {
  num: string;
  text: string;
  sub?: string;
  pill?: { text: string; tone: 'green' | 'red' | 'amber' | 'cobalt' };
  badgeColor?: 'cobalt' | 'purple' | 'steel' | 'emerald' | 'crimson' | 'amber';
  brand?: BrandKey;
}

export type BeatLayout =
  | {
      kind: 'chapter';
      chapterNum: string;
      eyebrow: string;
      title: string;
      subtitle?: string;
      brands?: BrandKey[];
    }
  | {
      kind: 'hero_stat';
      eyebrow: string;
      stat: string;
      statUnit?: string;
      statTone?: 'amber' | 'crimson' | 'cobalt' | 'emerald' | 'steel';
      headline: string;
      dashedBox?: string;
      subNote?: string;
      brands?: BrandKey[];
      sparkle?: boolean;
    }
  | {
      kind: 'bar_chart';
      eyebrow: string;
      headline: string;
      subText?: string;
      badge?: { text: string; tone: 'amber' | 'crimson' | 'cobalt' | 'emerald' };
      chartTitle: string;
      chartUnit: string;
      brand?: BrandKey;
      targetLine?: { pct: number; label: string };
      bars: BarItem[];
      arrow?: 'up' | 'down';
    }
  | {
      kind: 'line_chart';
      eyebrow: string;
      headline: string;
      subText?: string;
      brand?: BrandKey;
      chartTitle: string;
      lineColor: 'cobalt' | 'crimson' | 'emerald' | 'amber';
      points: LinePoint[];
      summaryPill?: { text: string; tone: 'green' | 'red' | 'amber' | 'cobalt' };
    }
  | {
      kind: 'split';
      left: {
        brand?: BrandKey;
        brands?: BrandKey[];
        eyebrow: string;
        headline: string;
        stat?: string;
        pill: string;
        accent: 'amber' | 'crimson' | 'cobalt' | 'emerald';
      };
      right: {
        brand?: BrandKey;
        brands?: BrandKey[];
        eyebrow: string;
        headline: string;
        stat?: string;
        pill: string;
        accent: 'amber' | 'crimson' | 'cobalt' | 'emerald';
      };
    }
  | {
      kind: 'checklist';
      eyebrow: string;
      headline?: string;
      items: CheckItem[];
      sparkle?: boolean;
    }
  | {
      kind: 'dotted_focus';
      brands: BrandKey[];
      ringLabel: string;
      eyebrow: string;
      headline: string;
      cardHeader: string;
      cardStatus?: { text: string; tone: 'cobalt' | 'emerald' | 'crimson' | 'amber' };
      cardBody: string;
      cardFooter?: string;
      dashedTag?: string;
      progressPct?: number;
      progressTone?: 'cobalt' | 'crimson' | 'emerald' | 'amber';
    }
  | {
      kind: 'ticker_grid';
      eyebrow: string;
      headline: string;
      subNote?: string;
      cards: TickerCard[];
    }
  | {
      kind: 'finale_target';
      eyebrow: string;
      headline: string;
      cards: CheckItem[];
      targetLabel: string;
      disclaimer?: string;
    };

export interface VideoBeat {
  id: string;
  startSec: number;
  endSec: number;
  chapterTag: string;
  transition: TransitionKind;
  layout: BeatLayout;
}
