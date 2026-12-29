import type ThemeBuilderNode from "@/types/ThemeBuilderNode.ts";
import type {ContextInputRef} from "@/types/NodeInputs.ts";

export default interface ContextNode extends ThemeBuilderNode {
  states: Record<string, FgBgPair>
}

export interface NamedState {
  name: string,
  fgBgPair: FgBgPair
}

export interface FgBgPair {
  fgColor: ContextInputRef
  bgColor: ContextInputRef
}
