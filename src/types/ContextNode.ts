import type ThemeBuilderNode from "@/types/ThemeBuilderNode.ts";

export default interface ContextNode extends ThemeBuilderNode {
  states: Record<string, FgBgPair>
}

export interface NamedState {
  name: string,
  fgBgPair: FgBgPair
}

export interface FgBgPair {
  fgColorId: string,
  bgColorId: string
}