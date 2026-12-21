import type {OklchColor} from "@colordx/core";
import type ThemeBuilderNode from "@/types/ThemeBuilderNode.ts";

export default interface SwatchNode extends ThemeBuilderNode {
  color: OklchColor
}
