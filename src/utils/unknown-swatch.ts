import type SwatchNode from "@/types/SwatchNode.ts";
import {UNKNOWN_SWATCH} from "@/types/SwatchNode.ts";
import type {CSSProperties} from "react";
import {colordx} from "@colordx/core";

export function safeColorSwatchClass(colorSwatch: SwatchNode): string {
  const unknownSwatch = colorSwatch.id == UNKNOWN_SWATCH.id;

  if (unknownSwatch) {
    return "missing-bg"
  } else {
    return "";
  }
}

export function safeColorSwatchStyle(colorSwatch: SwatchNode, attribute: keyof CSSProperties): CSSProperties | undefined {
  const unknownSwatch = colorSwatch.id == UNKNOWN_SWATCH.id;

  return unknownSwatch ? undefined : {[attribute]: colordx(colorSwatch.color).toOklchString(4)};
}
