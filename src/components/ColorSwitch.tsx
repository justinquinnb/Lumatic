import {useAppSelector} from "@/store/LumaticaStore.ts";
import type SwitchNode from "@/types/SwitchNode";
import type {ViewSettingsState} from "@/store/ViewSettingsSlice.ts";
import type {SwatchNodesState} from "@/store/SwatchNodesSlice.ts";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card.tsx";

export default function ColorSwitch({colorSwitch, className}: {
  colorSwitch: SwitchNode,
  className?: string
}) {
  const viewSettingsState: ViewSettingsState = useAppSelector(state => state.viewSettings);
  const swatchNodes: SwatchNodesState = useAppSelector(state => state.swatchNodes);

  const lightColor = swatchNodes[colorSwitch.lightColorId].color;
  const darkColor = swatchNodes[colorSwitch.darkColorId].color;

  return (
      <Card className={`${className} gap-0 p-0`}>
        <CardHeader className={`mb-2 mt-2`}>
          <CardTitle className={`text-sm text-center`}>{colorSwitch.name}</CardTitle>
        </CardHeader>
        <CardContent className={`p-0 flex flex-row w-full`}>
          <div className={`aspect-square w-1/2 border-t border-t-accent ${viewSettingsState.paletteTheme === 'light' ? "border-b-blue-600 border-b-8" : ""}`}
              style={{backgroundColor: `hsl(${lightColor.hue} ${lightColor.saturation}% ${lightColor.lightness}%)`}}/>
          <div className={`aspect-square w-1/2 border-t border-t-accent ${viewSettingsState.paletteTheme === 'dark' ? "border-b-blue-600 border-b-8" : ""}`}
              style={{backgroundColor: `hsl(${darkColor.hue} ${darkColor.saturation}% ${darkColor.lightness}%)`}}/>
        </CardContent>
      </Card>
  )
}