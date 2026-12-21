import type ThemeBuilderNode from "@/types/ThemeBuilderNode.ts";

export default interface SwitchNode extends ThemeBuilderNode {
  lightColorId: string,
  darkColorId: string
}
