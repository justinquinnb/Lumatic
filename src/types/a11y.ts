import type {AnyColor} from "@colordx/core";

export type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

export type ColorPair = {
  foreground: AnyColor,
  background: AnyColor
}

export interface FontMetrics {
  /** Ratio of lowercase x-height to font-size (Reference Helvetica/Arial ≈ 0.52) */
  xHeightRatio?: number;
  /** Weight offset relative to reference font (e.g., -100 if thinner than Arial) */
  weightDelta?: number;
}

export interface TextContrastContext extends ColorPair {
  kind: "text";
  role: "body" | "fluent" | "spot";
  fontSize: number;
  fontWeight: FontWeight;
  fontMetrics?: FontMetrics;
}

export interface NonTextContrastContext extends ColorPair {
  kind: "non-text";
  role: "interactive" | "divider";
  minDimension: number;
}

export interface DecorativeContrastContext extends ColorPair {
  kind: "decorative";
}

export type ContrastContext =
    | TextContrastContext
    | NonTextContrastContext
    | DecorativeContrastContext;

export const WCAG_STANDARDS = [
  "WCAG 2.x AA",
  "WCAG 2.x AAA",
] as const;

export const APCA_STANDARDS = [
  "APCA Bronze",
  "APCA Silver",
  "APCA Gold",
] as const;

export const SUPPORTED_STANDARDS = [
  ...WCAG_STANDARDS,
  ...APCA_STANDARDS,
] as const;

export type ContrastStandard = (typeof SUPPORTED_STANDARDS)[number];

export interface ContrastEvaluation {
  /** WCAG ratio (1–21) or signed APCA Lc (-108 to +106) */
  score: number;
  /** Whether the element meets or is exempt from the target standard */
  passed: boolean;
}

export type StateTestResults = Record<ContrastStandard, ContrastEvaluation>;

export const APCA_SIZES = [12, 14, 15, 16, 18, 21, 24, 28, 32, 36, 42, 48, 60, 72] as const;