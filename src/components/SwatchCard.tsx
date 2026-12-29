import type SwatchNode from "../types/SwatchNode.ts";
import {editColor, editColorName, removeSwatch} from "@/store/SwatchNodesSlice.ts";
import {useAppDispatch, useAppSelector} from "@/store/LumaticStore.ts";
import {NumberInput, NumberInputInput} from "@/components/ui/number-input.tsx";
import {Slider} from "@/components/ui/slider.tsx";
import {InputGroup, InputGroupAddon, InputGroupText} from "@/components/ui/input-group.tsx";
import {colordx, type OklchColor} from "@colordx/core";
import {Button} from "@/components/ui/button.tsx";
import {ClipboardPaste, CopyIcon} from "lucide-react";
import {Separator} from "@/components/ui/separator.tsx";
import {
  formatColorAs,
  parseCssColor,
  SUPPORTED_COLOR_FORMAT_LABELS,
  type SupportedColorFormat,
  toCssVarName
} from "@/utils/color-format.ts";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "@/components/ui/tooltip.tsx";
import {toast} from "@/components/ui/toast.tsx";
import NodeCard from "@/components/NodeCard.tsx";
import React, {type CSSProperties} from "react";

interface SliderRowProps {
  label: string;
  channel: "l" | "c" | "h";
  onValueChange: (value: number) => void;
}

export default function SwatchCard({colorSwatch, className}: {
  colorSwatch: SwatchNode,
  className?: string
}) {
  const dispatch = useAppDispatch();
  const preferredColorFormat = useAppSelector(state => state.appSettings.preferredColorFormat);

  const sliders: SliderRowProps[] = [
    {
      label: "L",
      channel: "l",
      onValueChange: (value) => dispatch(editColor({
        id: colorSwatch.id,
        color: {...colorSwatch.color, l: value},
      }))
    },
    {
      label: "C",
      channel: "c",
      onValueChange: (value) => dispatch(editColor({
        id: colorSwatch.id,
        color: {...colorSwatch.color, c: value},
      }))
    },
    {
      label: "H",
      channel: "h",
      onValueChange: (value) => dispatch(editColor({
        id: colorSwatch.id,
        color: {...colorSwatch.color, h: value},
      }))
    }
  ];

  const pasteColorFromClipboard: () => Promise<void> = async () => {
    const clipboard = await navigator.clipboard.readText();

    try {
      // Parse into an OkLCH color and optional name
      const parsedData = parseCssColor(clipboard);

      // Update palette state
      if (parsedData.name) {
        dispatch(editColorName({id: colorSwatch.id, name: parsedData.name}));
      }

      dispatch(editColor({id: colorSwatch.id, color: parsedData.color}));

      // Success toast
      toast.success((parsedData.name) ? "Pasted CSS variable!" : "Pasted CSS color!", {
        description: clipboard
      });
    } catch {
      // Failure toast
      toast.error("Could not paste color from clipboard");
    }
  }

  return (
      <NodeCard node={colorSwatch} onEditName={editColorName} onRemove={removeSwatch}
                className={className}
                popoverContent={(
                    <>
                      <div className={`flex flex-col gap-2.5`}>
                        {
                          sliders.map((sliderProps) =>
                              <SliderRow label={sliderProps.label} channel={sliderProps.channel}
                                         color={colorSwatch.color} key={sliderProps.label}
                                         onValueChange={sliderProps.onValueChange}/>
                          )
                        }
                      </div>
                      <Tooltip>
                        <TooltipTrigger
                            render={<Button onClick={() => pasteColorFromClipboard()}/>}>
                          <ClipboardPaste/> Paste Color
                        </TooltipTrigger>
                        <TooltipContent
                            className={`bg-background **:data-[slot=tooltip-arrow]:bg-background`}>
                          <span className={`text-primary`}>Paste any major CSS color format or one assigned to a CSS variable.</span>
                        </TooltipContent>
                      </Tooltip>
                      <Separator/>
                      <CopyOptions colorSwatch={colorSwatch}
                                   preferredOutput={preferredColorFormat}/>
                    </>
                )}>
        <div className={`block aspect-square w-full h-full`}
             style={{backgroundColor: colordx(colorSwatch.color).toOklchString(4)}}/>
      </NodeCard>
  );
}

function SliderRow({label, channel, onValueChange, color}: {
  label: string;
  channel: "l" | "c" | "h";
  onValueChange: (value: number) => void;
  color: OklchColor
}) {
  let max = 1;
  let step = 1;
  let scale = 1;
  const value = color[channel];

  switch (channel) {
    case "l":
      step = 0.01;
      scale = 100;
      break;
    case "c":
      max = 0.4;
      step = 0.001;
      break;
    case "h":
      max = 360;
      step = 1;
  }

  const trackGradientCss = buildTrackGradient(channel, color);

  return (
      <div className={`flex flex-row gap-4 items-center`}
           style={{
             "--l": color.l,
             "--c": color.c,
             "--h": color.h,
             "--track-bg": trackGradientCss,
           } as CSSProperties}>
        <label className={`text-sm shrink-0`}>{label}</label>
        <Slider value={value * scale} min={0} max={max * scale} step={step * scale}
                onValueChange={(value) => onValueChange(Number(value) / scale)}
                className="flex-1 **:data-[slot=slider-thumb]:size-4 **:data-[slot=slider-thumb]:border-input **:data-[slot=slider-thumb]:bg-[oklch(var(--l)_var(--c)_var(--h))] **:data-[slot=slider-track]:border **:data-[slot=slider-track]:bg-clip-padding **:data-[slot=slider-range]:bg-transparent **:data-[slot=slider-track]:h-2 **:data-[slot=slider-track]:bg-(image:--track-bg)"
        />
        <InputGroup className={`shrink-0 w-[7.5ch]`}>
          <NumberInput min={0} max={max * scale} step={step * scale} value={value * scale}
                       className={`tabular-nums`} wheel={true}
                       onValueChange={(value) => {
                         if (!Number.isNaN(value) && value) {
                           const scaledVal = value / scale;
                           const clamped = Math.min(max, Math.max(0, scaledVal));
                           onValueChange(clamped);
                         }
                       }}
          >
            <NumberInputInput/>
          </NumberInput>
          {(channel == "l") ?
              (
                  <InputGroupAddon align={"inline-end"}>
                    <InputGroupText>%</InputGroupText>
                  </InputGroupAddon>
              ) : ""
          }
        </InputGroup>
      </div>
  )
}

function CopyOptions({colorSwatch, preferredOutput, className}: {
  colorSwatch: SwatchNode,
  preferredOutput: SupportedColorFormat,
  className?: string
}) {
  const formattedColor = formatColorAs(colorSwatch.color, preferredOutput);
  const formattedName = toCssVarName(colorSwatch.name);
  const asVariable = `--${formattedName}: ${formattedColor}`;

  return (
      <TooltipProvider>
        <div className={`${className} w-full grid grid-cols-2 gap-2`}>
          <Tooltip>
            <TooltipTrigger
                render={
                  <Button variant={"outline"} className={`text-xs w-full`} onClick={() => {
                    navigator.clipboard.writeText(formattedColor).then(() =>
                        toast("Copied to clipboard!", {description: formattedColor}));
                  }}
                  />
                }>
              <CopyIcon/> {SUPPORTED_COLOR_FORMAT_LABELS[preferredOutput]} Code
            </TooltipTrigger>
            <TooltipContent className={`bg-background **:data-[slot=tooltip-arrow]:bg-background`}>
              <span className={`font-mono select-none text-primary`}>{formattedColor}</span>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
                render={
                  <Button variant={"outline"} className={`text-xs w-full`} onClick={() => {
                    navigator.clipboard.writeText(asVariable).then(() =>
                        toast("Copied to clipboard!", {description: asVariable}));
                  }}
                  />
                }>
              <CopyIcon/> CSS Variable
            </TooltipTrigger>
            <TooltipContent className={`bg-background **:data-[slot=tooltip-arrow]:bg-background`}>
              <span className={`font-mono select-none text-primary`}>{asVariable}</span>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
  )
}

function buildTrackGradient(
    channel: "l" | "c" | "h",
    color: OklchColor,
    stops = 25,
): string {
  const parts: string[] = [];

  for (let i = 0; i < stops; i++) {
    const t = i / (stops - 1);
    let sample: OklchColor;

    switch (channel) {
      case "l":
        sample = {l: t, c: color.c, h: color.h, alpha: 1};
        break;
      case "c":
        sample = {l: color.l, c: t * 0.4, h: color.h, alpha: 1};
        break;
      case "h":
        sample = {l: color.l, c: color.c, h: t * 360, alpha: 1};
        break;
    }

    parts.push(`${colordx(sample).toOklchString(4)} ${(t * 100).toFixed(2)}%`);
  }

  return `linear-gradient(to right, ${parts.join(", ")})`;
}
