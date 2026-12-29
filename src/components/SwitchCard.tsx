import {useAppDispatch, useAppSelector} from "@/store/LumaticStore.ts";
import type SwitchNode from "@/types/SwitchNode";
import {type SwatchNodesState} from "@/store/SwatchNodesSlice.ts";
import {
  createNewSwitch,
  editDarkColorId,
  editLightColorId,
  editSwitchName,
  removeSwitch
} from "@/store/SwitchNodesSlice.ts";
import {ArrowUpDownIcon, CopyPlusIcon, MoonIcon, QuestionMarkIcon, SunIcon} from "lucide-react";
import type SwatchNode from "@/types/SwatchNode.ts";
import {toSwatchRef, UNKNOWN_SWATCH} from "@/types/SwatchNode.ts";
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
import NodeCard from "@/components/NodeCard.tsx";
import type {SwitchInputRef} from "@/types/NodeInputs.ts";

export default function SwitchCard({colorSwitch, className}: {
  colorSwitch: SwitchNode,
  className?: string
}) {
  const dispatch = useAppDispatch();
  const paletteTheme = useAppSelector(state => state.appSettings.paletteTheme);

  const lightSwatch = useAppSelector(state => state.swatchNodes[colorSwitch.lightColor.id]) ?? UNKNOWN_SWATCH;
  const darkSwatch = useAppSelector(state => state.swatchNodes[colorSwitch.darkColor.id]) ?? UNKNOWN_SWATCH;
  const refsUnknownSwatch = lightSwatch.id === UNKNOWN_SWATCH.id || darkSwatch.id === UNKNOWN_SWATCH.id;
  const darkThemeActive = paletteTheme === 'dark';

  return (
      <NodeCard node={colorSwitch} onEditName={editSwitchName} onRemove={removeSwitch}
                className={`${className} ${refsUnknownSwatch ? "outline outline-destructive" : ""}`}
                popoverContent={(
                    <>
                      <SwatchSelector
                          selected={{light: lightSwatch, dark: darkSwatch}}
                          onSelect={
                            {
                              light: (ref) => dispatch(editLightColorId({
                                id: colorSwitch.id,
                                lightColor: ref
                              })),
                              dark: (ref) => dispatch(editDarkColorId({
                                id: colorSwitch.id,
                                darkColor: ref
                              }))
                            }
                          }
                          onSwap={() => {
                            const pastLightSwatch = lightSwatch;
                            dispatch(editLightColorId({
                              id: colorSwitch.id,
                              lightColor: toSwatchRef(darkSwatch)
                            }));
                            dispatch(editDarkColorId({
                              id: colorSwitch.id,
                              darkColor: toSwatchRef(pastLightSwatch)
                            }));
                          }}
                      />
                      <Separator/>
                      <Tooltip>
                        <TooltipTrigger
                            render={
                              <Button variant={"outline"} className={`text-xs w-full`}
                                      onClick={() => {
                                        dispatch(createNewSwitch({
                                          name: colorSwitch.name + " Inverse",
                                          lightColor: colorSwitch.darkColor,
                                          darkColor: colorSwitch.lightColor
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
                    </>
                )}>
        <div className={`flex flex-row w-full`}>
          <SwitchSwatch colorSwatch={lightSwatch} forDarkTheme={false}
                        isDarkTheme={darkThemeActive} className={`w-1/2`}/>
          <SwitchSwatch colorSwatch={darkSwatch} forDarkTheme={true}
                        isDarkTheme={darkThemeActive} className={`w-1/2`}/>
        </div>
      </NodeCard>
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

function SwatchSelector({selected, onSelect, onSwap}: {
  selected: { light: SwatchNode, dark: SwatchNode },
  onSelect: { light: (ref: SwitchInputRef) => void, dark: (ref: SwitchInputRef) => void },
  onSwap: () => void
}) {
  const swatchNodes: SwatchNodesState = useAppSelector(state => state.swatchNodes);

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
  onSelect: (ref: SwitchInputRef) => void,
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
                    onSelect(toSwatchRef(swatchNode))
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
