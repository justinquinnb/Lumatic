import {useAppSelector} from "@/store/LumaticaStore.ts";
import type SwitchNode from "@/types/SwitchNode";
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
        <p>Light In: H:{lightColor.hue} S:{lightColor.saturation} L:{lightColor.lightness}</p>
        <p>Dark In: H:{darkColor.hue} S:{darkColor.saturation} L:{darkColor.lightness}</p>
        <p>Output: H:{outputColor.hue} S:{outputColor.saturation} L:{outputColor.lightness}</p>
      </>
  )
}