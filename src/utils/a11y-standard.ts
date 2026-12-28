import { colordx, extend, type AnyColor } from "@colordx/core";
import a11y from "@colordx/core/plugins/a11y";

extend([a11y]);

export type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

export interface ColorPair {
  background: AnyColor;
  foreground: AnyColor;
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

const APCA_SIZES = [12, 14, 15, 16, 18, 21, 24, 28, 32, 36, 42, 48, 60, 72] as const;

const APCA_LUT: Record<FontWeight, readonly (number | null)[]> = {
  100: [null, null, null, null, null, null, 90, 80, 75, 70, 65, 60, 55, 50],
  200: [null, null, null, null, 90, 80, 75, 70, 65, 60, 55, 50, 45, 45],
  300: [null, 90, 85, 80, 75, 70, 65, 60, 55, 50, 45, 45, 45, 45],
  400: [90, 80, 75, 70, 65, 60, 55, 50, 45, 45, 45, 45, 45, 45],
  500: [80, 70, 65, 60, 55, 50, 45, 45, 45, 45, 45, 45, 45, 45],
  600: [70, 60, 55, 50, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45],
  700: [60, 55, 50, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45],
  800: [null, 50, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45],
  900: [null, null, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45],
};

function getAPCAThreshold(fontSize: number, fontWeight: FontWeight): number | null {
  if (fontSize < 12) return null;
  const row = APCA_LUT[fontWeight];

  for (let i = APCA_SIZES.length - 1; i >= 0; i--) {
    if (fontSize >= APCA_SIZES[i]) {
      return row[i];
    }
  }
  return null;
}

export function evaluateContrast(
    context: ContrastContext,
    standard: ContrastStandard
): ContrastEvaluation {
  const fg = colordx(context.foreground);
  const bg = colordx(context.background);
  const isWCAG = standard.startsWith("WCAG");

  const score = isWCAG ? fg.contrast(bg) : fg.apcaContrast(bg);

  if (context.kind === "decorative") {
    return { score, passed: true };
  }

  // --- WCAG 2.x Evaluation ---
  if (isWCAG) {
    const isAAA = standard === "WCAG 2.x AAA";

    if (context.kind === "non-text") {
      if (context.role === "divider") {
        return { score, passed: true };
      }
      const required = isAAA ? 4.5 : 3.0;
      return { score, passed: score >= required };
    }

    const isLargeText =
        context.fontSize >= 24 || (context.fontSize >= 18.66 && context.fontWeight >= 700);

    const required = isAAA
        ? isLargeText ? 4.5 : 7.0
        : isLargeText ? 3.0 : 4.5;

    return { score, passed: score >= required };
  }

  // --- APCA Evaluation ---
  const absLc = Math.abs(score);

  if (context.kind === "non-text") {
    if (standard === "APCA Bronze") {
      return { score, passed: true };
    }
    const required =
        context.minDimension >= 5 ? 15 : context.minDimension >= 2 ? 30 : 45;
    return { score, passed: absLc >= required };
  }

  if (context.role === "spot") {
    if (standard === "APCA Bronze") {
      return { score, passed: true };
    }
    return { score, passed: context.fontSize >= 10 && absLc >= 30 };
  }

  // Fluent & Body Text
  let effectiveSize = context.fontSize;
  let effectiveWeight = context.fontWeight;

  if (standard === "APCA Gold" && context.fontMetrics) {
    if (context.fontMetrics.xHeightRatio) {
      effectiveSize = context.fontSize * (context.fontMetrics.xHeightRatio / 0.52);
    }
    if (context.fontMetrics.weightDelta) {
      const adjusted = Math.round((effectiveWeight + context.fontMetrics.weightDelta) / 100) * 100;
      effectiveWeight = Math.min(900, Math.max(100, adjusted)) as FontWeight;
    }
  }

  const minSize = standard === "APCA Gold" ? 18 : standard === "APCA Silver" ? 13 : 12;
  if (effectiveSize < minSize) {
    return { score, passed: false };
  }

  const baseLc = getAPCAThreshold(effectiveSize, effectiveWeight);
  if (baseLc === null) {
    return { score, passed: false };
  }

  const required = context.role === "body" ? Math.min(90, baseLc + 15) : baseLc;
  return { score, passed: absLc >= required };
}
