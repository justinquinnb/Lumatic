import {Separator} from "@/components/ui/separator.tsx";
import {useAppDispatch, useAppSelector} from "@/store/LumaticaStore.ts";
import {
  setPaletteTheme,
  setSelectedView,
  type ViewSettingsState
} from "@/store/ViewSettingsSlice.ts";
import {Tabs, TabsList, TabsTrigger} from "@/components/ui/tabs.tsx";
import {DiagramFlowHorizontalIcon, MoonIcon, Scale3dIcon, SunIcon} from "lucide-react";
import {Toggle} from "@/components/ui/toggle.tsx";

export default function SwitcherBar({className}: { className?: string }) {
  const viewSettings: ViewSettingsState = useAppSelector(state => state.viewSettings);
  const dispatch = useAppDispatch();

  return (
      <nav
          className={`${className} flex flex-row items-center gap-2 bg-card border rounded-lg px-2 py-1.5 shadow-sm h-10`}>
        <Tabs value={viewSettings.selectedView}
              onValueChange={value => dispatch(setSelectedView(value))}>
          <TabsList className={`bg-muted p-1`}>
            <TabsTrigger className={`px-3 py-1.5`} value={"graph"}>
              <DiagramFlowHorizontalIcon aria-hidden={true} className={"size-4"}/>
              Graph
            </TabsTrigger>
            <TabsTrigger className={`px-3 py-1.5`} value={"spatial"}>
              <Scale3dIcon aria-hidden={true} className={"size-4"}/>
              Spatial
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <Separator orientation={"vertical"} className={"h-full"}/>
        <Toggle pressed={viewSettings.paletteTheme === "dark"} className={"w-[8ch]"}
                onPressedChange={() => dispatch(setPaletteTheme(viewSettings.paletteTheme === "dark" ? "light" : "dark"))}>
          {
            viewSettings.paletteTheme === "dark" ? (
                <>
                <SunIcon className={"size-4"}/> Light
                </>
            ): (
                <>
                <MoonIcon className={"size-4"}/> Dark
                </>
            )
          }
        </Toggle>
      </nav>
  )
}