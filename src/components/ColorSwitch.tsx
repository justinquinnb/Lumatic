import {useAppDispatch, useAppSelector} from "@/store/LumaticaStore.ts";
import type SwitchNode from "@/types/SwitchNode";
import type {ViewSettingsState} from "@/store/ViewSettingsSlice.ts";
import {type SwatchNodesState} from "@/store/SwatchNodesSlice.ts";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover.tsx";
import NodeMetadataEditor from "@/components/NodeMetadataEditor.tsx";
import {
  createNewSwitch,
  editDarkColorId,
  editLightColorId,
  editSwitchName,
  removeSwitch
} from "@/store/SwitchNodesSlice.ts";
import {ArrowUpDownIcon, CopyPlusIcon, MoonIcon, QuestionMarkIcon, SunIcon} from "lucide-react";
import type SwatchNode from "@/types/SwatchNode.ts";
import {UNKNOWN_SWATCH} from "@/types/SwatchNode.ts";
import {colordx} from "@colordx/core";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  useComboboxAnchor
} from "@/components/ui/combobox.tsx";
import {InputGroupAddon} from "@/components/ui/input-group.tsx";
import {Field} from "@/components/ui/field.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Tooltip, TooltipContent, TooltipTrigger} from "@/components/ui/tooltip.tsx";
import {toast} from "@/components/ui/toast.tsx";
import {Separator} from "@/components/ui/separator.tsx";
import {safeColorSwatchClass, safeColorSwatchStyle} from "@/utils/unknown-swatch.ts";

export default function ColorSwitch({colorSwitch, className}: {
  colorSwitch: SwitchNode,
  className?: string
}) {
  const dispatch = useAppDispatch();
  const viewSettingsState: ViewSettingsState = useAppSelector(state => state.viewSettings);
  const swatchNodes: SwatchNodesState = useAppSelector(state => state.swatchNodes);

  const lightSwatch = swatchNodes[colorSwitch.lightColorId] ?? UNKNOWN_SWATCH;
  const darkSwatch = swatchNodes[colorSwitch.darkColorId] ?? UNKNOWN_SWATCH;
  const refsUnknownSwatch = swatchNodes[colorSwitch.lightColorId] == undefined || swatchNodes[colorSwitch.darkColorId] == undefined;
  const darkThemeActive = viewSettingsState.paletteTheme === 'dark';

  return (
      <Card
          className={`${className} gap-0 p-0 ${refsUnknownSwatch ? "outline outline-destructive" : ""}`}>
        <CardHeader className={`py-2`}>
          <CardTitle className={`text-sm text-center line-clamp-2`}>{colorSwitch.name}</CardTitle>
        </CardHeader>
        <CardContent className={`p-0`}>
          <Popover>
            <PopoverTrigger className={`flex flex-row w-full outline-1 cursor-pointer`}>
              <SwitchSwatch colorSwatch={lightSwatch} forDarkTheme={false}
                            isDarkTheme={darkThemeActive} className={`w-1/2`}/>
              <SwitchSwatch colorSwatch={darkSwatch} forDarkTheme={true}
                            isDarkTheme={darkThemeActive} className={`w-1/2`}/>
            </PopoverTrigger>
            <PopoverContent side={"right"} sideOffset={8}>
              <NodeMetadataEditor node={colorSwitch} onEditNameAction={editSwitchName}
                                  removeAction={removeSwitch}/>
              <SwatchSelector swatchNodes={swatchNodes}
                              selected={{light: lightSwatch, dark: darkSwatch}}
                              onSelect={
                                {
                                  light: (id) => dispatch(editLightColorId({
                                    id: colorSwitch.id,
                                    lightColorId: id
                                  })),
                                  dark: (id) => dispatch(editDarkColorId({
                                    id: colorSwitch.id,
                                    darkColorId: id
                                  }))
                                }
                              }
                              onSwap={() => {
                                const pastLightSwatch = lightSwatch;
                                dispatch(editLightColorId({
                                  id: colorSwitch.id,
                                  lightColorId: darkSwatch.id
                                }));
                                dispatch(editDarkColorId({
                                  id: colorSwitch.id,
                                  darkColorId: pastLightSwatch.id
                                }));
                              }}
              />
              <Separator/>
              <Tooltip>
                <TooltipTrigger
                    render={
                      <Button variant={"outline"} className={`text-xs w-full`} onClick={() => {
                        dispatch(createNewSwitch({
                          name: colorSwitch.name + " Inverse",
                          lightColorId: colorSwitch.darkColorId,
                          darkColorId: colorSwitch.lightColorId
                        }))
                        toast("Created inverse of switch!");
                      }}
                      />
                    }>
                  <CopyPlusIcon/> Create Inverse
                </TooltipTrigger>
                <TooltipContent
                    className={`bg-background **:data-[slot=tooltip-arrow]:bg-background`}>
                  <span className={`select-none text-primary`}>Create a new switch whose colors are inverted from this one.</span>
                </TooltipContent>
              </Tooltip>
            </PopoverContent>
          </Popover>
        </CardContent>
      </Card>
  )
}

function SwitchSwatch({colorSwatch, forDarkTheme, isDarkTheme, className}: {
  colorSwatch: SwatchNode,
  forDarkTheme: boolean,
  isDarkTheme: boolean,
  className?: string
}) {
  const bgColor = colordx(colorSwatch.color);
  const infoBgColor = bgColor.contrast('#ffffff') >= bgColor.contrast('#000000') ?
      bgColor.lighten(.05) :
      bgColor.darken(.05);
  const infoFgColor = infoBgColor.contrast('#ffffff') >= infoBgColor.contrast('#000000') ? '#ffffff' : '#000000';
  const isSelected = forDarkTheme === isDarkTheme;

  return (

      <div
          className={`${className} flex flex-col justify-end items-start aspect-square ${safeColorSwatchClass(colorSwatch)}`}
          style={safeColorSwatchStyle(colorSwatch, "backgroundColor")}>
        {colorSwatch.id == UNKNOWN_SWATCH.id ?
            <div className={`flex grow items-center justify-center w-full`}>
              <QuestionMarkIcon className={`size-12`}/>
            </div>
            : null
        }
        <div className={`flex flex-row gap-2 w-full justify-start items-center p-2`}
             style={{color: infoFgColor, backgroundColor: infoBgColor.toOklchString(4)}}>
          {forDarkTheme ?
              <MoonIcon className={`flex-none`} fill={isSelected ? infoFgColor : "none"}/> :
              <SunIcon className={`flex-none`} fill={isSelected ? infoFgColor : "none"}/>} <span
            className={`grow truncate text-left`}>{colorSwatch.name}</span>
        </div>
      </div>
  )
}

function SwatchSelector({swatchNodes, selected, onSelect, onSwap}: {
  swatchNodes: Record<string, SwatchNode>,
  selected: { light: SwatchNode, dark: SwatchNode },
  onSelect: { light: (id: string) => void, dark: (id: string) => void },
  onSwap: () => void
}) {
  return (
      <>
        <Label htmlFor={"lightCombobox"}>Light Color</Label>
        <div className="flex flex-row items-stretch w-full gap-2">
          <div className="flex-1 min-w-0">
            <SwatchCombobox
                swatchNodes={swatchNodes}
                selected={selected.light}
                onSelect={onSelect.light}
                inputId="lightCombobox"
                inputLabel="Light Color"
            />
            <Field className="mt-3">
              <Label htmlFor="darkCombobox">Dark Color</Label>
              <SwatchCombobox
                  swatchNodes={swatchNodes}
                  selected={selected.dark}
                  onSelect={onSelect.dark}
                  inputId="darkCombobox"
                  inputLabel="Dark Color"
              />
            </Field>
          </div>
          <Button className="h-auto self-stretch shrink-0" onClick={onSwap}>
            <ArrowUpDownIcon/>
          </Button>
        </div>

      </>
  );
}

function SwatchCombobox({swatchNodes, selected, onSelect, inputId, inputLabel}: {
  swatchNodes: Record<string, SwatchNode>,
  selected: SwatchNode,
  onSelect: (id: string) => void,
  inputId: string,
  inputLabel: string
}) {
  const dropdownRef = useComboboxAnchor();

  const selectableSwatches: SwatchNode[] = Object.entries(swatchNodes)
  .filter(value => value[0] != selected.id)
  .map((entry) => entry[1]);

  return (
      <Combobox items={selectableSwatches} value={selected}
                itemToStringLabel={(node) => node.name}
                onValueChange={(swatchNode) => {
                  if (swatchNode) {
                    onSelect(swatchNode.id)
                  }
                }}>
        <div ref={dropdownRef} className={`w-full`}>
          <ComboboxInput aria-label={inputLabel} placeholder={"Select"} id={inputId}>
            <InputGroupAddon>
                    <span aria-hidden={true} className={`size-4 rounded-sm outline-1`}
                          style={{backgroundColor: colordx(selected.color).toOklchString(4)}}/>
            </InputGroupAddon>
          </ComboboxInput>
        </div>
        <ComboboxContent anchor={dropdownRef}>
          <ComboboxEmpty>No swatches exist.</ComboboxEmpty>
          <ComboboxList className={`p`}>
            {(swatch, index) =>
                <ComboboxItem key={index} value={swatch} className={`flex flex-row w-full`}>
                        <span aria-hidden={true} className={`size-4 rounded-sm outline-1 flex-none`}
                              style={{backgroundColor: colordx(swatch.color).toOklchString(4)}}/>
                  <span className={`truncate grow`}>{swatch.name}</span>
                </ComboboxItem>
            }
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
  )
}
