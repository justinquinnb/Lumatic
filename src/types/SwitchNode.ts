import type ThemeBuilderNode from "@/types/ThemeBuilderNode.ts";
import type {SwitchInputRef, SwitchRef} from "@/types/NodeInputs.ts";

export default interface SwitchNode extends ThemeBuilderNode {
  lightColor: SwitchInputRef,
  darkColor: SwitchInputRef
}

export function toSwitchRef(node: Pick<SwitchNode, "id">): SwitchRef {
  return {type: "switch", id: node.id}
}
