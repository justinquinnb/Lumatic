import type {SwatchNodesState} from "@/store/SwatchNodesSlice.ts";
import type SwitchNode from "@/types/SwitchNode.ts";
import type {SwitchNodesState} from "@/store/SwitchNodesSlice.ts";

export function createRandomSwitchNode(swatches: SwatchNodesState, switches: SwitchNodesState): SwitchNode {
  const keys = Object.keys(swatches);
  let lightColorId = "unknown";
  let darkColorId = "unknown";

  if (keys.length >= 1) {
    if (keys.length > 1) {
      lightColorId = keys[Math.floor(Math.random() * keys.length)];
      const remainingKeys = keys.filter((key) => key !== lightColorId);
      darkColorId = remainingKeys[Math.floor(Math.random() * remainingKeys.length)];
    } else {
      const placeIn = Math.floor(Math.random() * 2);

      if (placeIn === 0) {
        lightColorId = keys[0];
      } else {
        darkColorId = keys[0];
      }
    }
  }

  return {
    id: crypto.randomUUID(),
    name: `Switch ${Object.keys(switches).length + 1}`,
    lightColorId: lightColorId,
    darkColorId: darkColorId
  }
}
