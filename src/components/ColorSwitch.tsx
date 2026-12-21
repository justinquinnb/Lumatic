import {useAppSelector} from "@/store/LumaticaStore.ts";
import type SwitchNode from "@/types/SwitchNode.ts";
import type {ViewSettingsState} from "@/store/ViewSettingsSlice.ts";
import type {SwatchNodesState} from "@/store/SwatchNodesSlice.ts";

export default function ColorSwitch({colorSwitch, className}: { colorSwitch: SwitchNode, className?: string }) {
  const viewSettingsState: ViewSettingsState = useAppSelector(state => state.viewSettings);
  const swatchNodes: SwatchNodesState = useAppSelector(state => state.swatchNodes);

  const lightColor = swatchNodes[colorSwitch.lightColorId].color;
  const darkColor = swatchNodes[colorSwitch.darkColorId].color;
  const outputColor = viewSettingsState.paletteTheme === 'light' ? lightColor : darkColor;

  return (
      <>
        <p>Light In: L:{lightColor.l} C:{lightColor.c} H:{lightColor.h}</p>
        <p>Dark In: L:{darkColor.l} C:{darkColor.c} H:{darkColor.h}</p>
        <p>Output: L:{outputColor.l} C:{outputColor.c} H:{outputColor.h}</p>
      </>
  )
}