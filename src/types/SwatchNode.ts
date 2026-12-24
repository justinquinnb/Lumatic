import type {OklchColor} from "@colordx/core";
import type ThemeBuilderNode from "@/types/ThemeBuilderNode.ts";

export default interface SwatchNode extends ThemeBuilderNode {
  color: OklchColor
}

export const UNKNOWN_SWATCH: SwatchNode = {
  id: "unknown",
  name: "Unknown Color",
  color: {l: .5999, c: 0, h: 0, alpha: 1}
}
