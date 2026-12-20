import type SwatchNode from "../types/SwatchNode";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerContent,
  ColorPickerContext,
  ColorPickerControl,
  ColorPickerSlider,
  ColorPickerTrigger,
  ColorPickerView,
} from "@/components/ui/color-picker";
import {editColor, editColorName, removeSwatch} from "@/store/SwatchNodesSlice.ts";
import {useAppDispatch} from "@/store/LumaticaStore.ts";
import {NumberInput, NumberInputInput} from "@/components/ui/number-input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {CheckIcon, PencilIcon, TrashIcon, XIcon} from "lucide-react";
import {
  Editable,
  EditableArea,
  EditableCancelTrigger,
  EditableContext,
  EditableControl,
  EditableEditTrigger,
  EditableInput,
  EditablePreview,
  EditableSubmitTrigger
} from "@/components/ui/editable.tsx";
import {Input} from "@/components/ui/input";

export default function ColorSwatch({colorSwatch, className}: { colorSwatch: SwatchNode, className?: string }) {
  const dispatch = useAppDispatch();

  return (
      <Card className={`${className} gap-0 p-0 relative`}>
        <CardHeader className={`mb-2 mt-2`}>
          <CardTitle className={`text-sm text-center`}>{colorSwatch.name}</CardTitle>
        </CardHeader>
        <CardContent className={`p-0`}>
          <ColorPicker
              value={`hsl(${colorSwatch.color.hue}, ${colorSwatch.color.saturation}%, ${colorSwatch.color.lightness}%)`}
              format={"hsla"} className={`w-full`}
              positioning={{placement: "right"}}
              onValueChange={(details) => dispatch(editColor({
                id: colorSwatch.id,
                color: {
                  hue: Math.min(359, details.value.getChannelValue("hue")),
                  saturation: details.value.getChannelValue("saturation"),
                  lightness: details.value.getChannelValue("lightness")
                }
              }))}>
            <ColorPickerControl className={`w-full aspect-square`}>
              <ColorPickerTrigger className={`w-full h-full border-t border-t-accent cursor-pointer`}
                                  style={{backgroundColor: `hsl(${colorSwatch.color.hue} ${colorSwatch.color.saturation}% ${colorSwatch.color.lightness}%)`}}/>
            </ColorPickerControl>
            <ColorPickerContent>
              <div className={`flex flex-row gap-2`}>
                <Editable activationMode={"click"} value={colorSwatch.name}
                          onValueChange={(e) => dispatch(editColorName({
                            id: colorSwatch.id,
                            name: e.value
                          }))}>
                  <EditableArea>
                    <EditableInput asChild>
                      <Input/>
                    </EditableInput>
                    <EditablePreview/>
                  </EditableArea>
                  <EditableControl>
                    <EditableContext>
                      {(editable) =>
                          editable.editing ? (
                              <>
                                <EditableCancelTrigger asChild>
                                  <Button aria-label="Cancel" size="icon-sm" variant="ghost">
                                    <XIcon aria-hidden="true"/>
                                  </Button>
                                </EditableCancelTrigger>
                                <EditableSubmitTrigger asChild>
                                  <Button aria-label="Save" size="icon-sm" variant="ghost">
                                    <CheckIcon aria-hidden="true"/>
                                  </Button>
                                </EditableSubmitTrigger>
                              </>
                          ) : (
                              <EditableEditTrigger asChild>
                                <Button aria-label="Edit" size="icon-sm" variant="ghost">
                                  <PencilIcon aria-hidden="true" className={`size-4`}/>
                                </Button>
                              </EditableEditTrigger>
                          )
                      }
                    </EditableContext>
                  </EditableControl>
                </Editable>
                <Button variant={"destructive"} onClick={() => dispatch(removeSwatch(colorSwatch.id))}>
                  <TrashIcon aria-hidden={true} className={`size-4`}/>
                </Button>
              </div>
              <ColorPickerArea xChannel={"saturation"} yChannel={"lightness"}>
                <ColorPickerAreaThumb/>
              </ColorPickerArea>
              <ColorPickerView format={"hsla"}>
                <SliderRow label={"H"} channel={"hue"}/>
                <SliderRow label={"S"} channel={"saturation"}/>
                <SliderRow label={"L"} channel={"lightness"}/>
              </ColorPickerView>
            </ColorPickerContent>
          </ColorPicker>
        </CardContent>
      </Card>
  );
}

function SliderRow({label, channel}: {
  label: string,
  channel: "hue" | "saturation" | "lightness"
}) {
  const maxValue = channel === "hue" ? 359 : 100;

  return (
      <div className={`flex flex-row gap-4 items-center`}>
        <span className={`text-sm`}>{label}</span>
        <ColorPickerContext>
          {(colorPicker) =>
              <>
                <ColorPickerSlider channel={channel}/>
                <NumberInput min={0} max={maxValue} className={`w-[8ch]`}
                             value={Math.round(colorPicker.value.getChannelValue(channel))}
                             onValueChange={(details) => {
                               const next = Number(details.value);
                               if (!Number.isNaN(next) && details.value !== "") {
                                 const clamped = Math.min(maxValue, Math.max(0, next));
                                 colorPicker.setChannelValue(channel, clamped);
                               }
                             }}>
                  <NumberInputInput/>
                </NumberInput>
              </>
          }
        </ColorPickerContext>
      </div>
  )
}
