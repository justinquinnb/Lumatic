import {useEffect} from "react";
import type SwatchNode from "../types/SwatchNode";
import {Card, CardContent, CardFooter} from "@/components/ui/card";
import {
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerRootProvider,
  ColorPickerSlider,
  parseColor,
  useColorPicker,
} from "@/components/ui/color-picker";
import {editColorCode} from "@/store/SwatchNodesSlice.ts";
import {useAppDispatch} from "@/store/PaletteStore.ts";
import {NumberInput, NumberInputGroup, NumberInputInput,} from "@/components/ui/number-input.tsx";

type HslChannel = "hue" | "saturation" | "lightness";

export default function Swatch({swatch}: { swatch: SwatchNode }) {
  const colorPicker = useColorPicker({
    defaultValue: parseColor(swatch.code),
    format: "hsla",
    inline: true,
  });
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(
        editColorCode({
          id: swatch.id,
          code: colorPicker.value.toString("hex"),
        })
    );
  }, [colorPicker.value, dispatch, swatch.id]);

  const renderChannelRow = (label: string, channel: HslChannel) => {
    const channelValue = Math.round(Number(colorPicker.getChannelValue(channel)));

    return (
        <div className="flex w-full flex-col items-center gap-2">
          <NumberInput
              min={0}
              max={channel === "hue" ? 360 : 100}
              className="flex w-fit flex-row items-center justify-center"
              value={String(channelValue)}
              onValueChange={(details) => {
                if (!Number.isNaN(details.value)) {
                  colorPicker.setChannelValue(channel, Number(details.value));
                }
              }}
          >
            {label}
            <NumberInputGroup>
              <NumberInputInput
                  onChange={(event) => {
                    const raw = event.currentTarget.value;
                    if (raw.trim() === "") return;
                    const parsed = Number(raw);
                    if (!Number.isNaN(parsed)) {
                      colorPicker.setChannelValue(channel, parsed);
                    }
                  }}
              />
            </NumberInputGroup>
          </NumberInput>
          <ColorPickerSlider channel={channel}/>
        </div>
    );
  };

  return (
      <ColorPickerRootProvider value={colorPicker} className="w-1/3">
        <Card className="w-full">
          <CardContent className="w-full">
            <ColorPickerArea className="h-40 w-full">
              <ColorPickerAreaThumb/>
            </ColorPickerArea>
          </CardContent>
          <CardFooter>
            <div className="flex w-full flex-col gap-3">
              {renderChannelRow("H", "hue")}
              {renderChannelRow("S", "saturation")}
              {renderChannelRow("L", "lightness")}
            </div>
          </CardFooter>
        </Card>
      </ColorPickerRootProvider>
  );
}
