"use client";

import { Switch as SwitchPrimitive, SwitchThumb } from "@ui-sdk/react/switch";
import type React from "react";
import { cn } from "@/lib/utils";

/*
 * UI SDK's switch: a button with `role="switch"` and the hidden native input
 * the form submits, marked `data-checked` or `data-unchecked`, its thumb too.
 * Inside a `Field` it takes the field's label, description, invalid and
 * disabled state. A style draws the track and the thumb (and slides it, by
 * the reading direction) through its hooks; what's written here holds in
 * every style: a hit area of at least 44px on coarse pointers, and the
 * disabled state.
 */

export type SwitchProps = Omit<
  React.ComponentProps<typeof SwitchPrimitive>,
  "className" | "children"
> & {
  className?: string;
  size?: "sm" | "default";
};

export const Switch = (props: SwitchProps) => {
  const { className, size = "default", ...rest } = props;

  return (
    <SwitchPrimitive
      className={cn(
        "transition-all data-checked:bg-primary data-unchecked:bg-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 dark:data-unchecked:bg-input/80 shrink-0 rounded-full border border-transparent focus-visible:ring-3 aria-invalid:ring-3 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:border-transparent data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] peer group/switch relative inline-flex items-center outline-none after:absolute after:-inset-x-3 after:-inset-y-2 pointer-coarse:after:inset-y-[min(0px,calc((100%-2.75rem)/2))] data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      data-size={size}
      {...rest}
    >
      <SwitchThumb className="bg-background dark:data-unchecked:bg-foreground dark:data-checked:bg-primary-foreground rounded-full group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 [&:dir(rtl):is([data-checked],[data-state=checked])]:translate-x-[calc(2px_-_100%)] pointer-events-none block ring-0 transition-transform motion-reduce:transition-none" />
    </SwitchPrimitive>
  );
};
