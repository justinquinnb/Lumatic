"use client";

import {
  createSegmentedControlController,
  SegmentedControlIndicator,
  SegmentedControlItem,
  SegmentedControl as SegmentedControlPrimitive,
} from "@ui-sdk/react/segmented-control";
import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";
import { cn } from "@/lib/utils";

/*
 * UI SDK's segmented control under Ark's name for it: a radio group drawn
 * as a row of buttons, one tab stop, the arrow keys on both axes moving the
 * choice by the reading direction, and a hidden native radio per item for
 * the form. The checked item is `data-checked`. The group holds its own
 * indicator, measured into `--segmented-control-indicator-*` and marked
 * `data-visible` once placed, which a style may slide to the choice (or to
 * the item under the pointer, with `followHover`) or leave empty.
 */

export { createSegmentedControlController as createSegmentGroupController };

type SegmentedControlPrimitiveProps<T extends string> = React.ComponentProps<
  typeof SegmentedControlPrimitive<T>
>;

export const segmentGroupVariants = cva(
  "rounded-lg group/segment-group relative isolate flex w-fit data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
  {
    defaultVariants: {
      variant: "default",
    },
    variants: {
      variant: {
        default: "gap-2",
        underline: "gap-1 rounded-none border-input data-[orientation=horizontal]:border-b data-[orientation=vertical]:border-s",
      },
    },
  }
);

type SegmentGroupVariants = VariantProps<typeof segmentGroupVariants>;

export type SegmentGroupProps<T extends string = string> = Omit<
  SegmentedControlPrimitiveProps<T>,
  "className" | "children"
> & {
  /** The items. */
  children?: React.ReactNode;
  /** Classes for the group, merged with its own. */
  className?: string;
  /**
   * The indicator follows the item under the pointer, and goes back to the
   * checked one when the pointer leaves.
   *
   * @default false
   */
  followHover?: boolean;
  /**
   * Which way the items run. The arrow keys on both axes move between them
   * either way, as in any radio group.
   *
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /**
   * A filled track with the choice drawn on it, or an underline under the
   * choice.
   *
   * @default "default"
   */
  variant?: Exclude<SegmentGroupVariants["variant"], null>;
};

export const SegmentGroup = <T extends string = string>(
  props: SegmentGroupProps<T>
) => {
  const {
    children,
    className,
    followHover = false,
    orientation = "horizontal",
    variant = "default",
    ...rest
  } = props;

  return (
    <SegmentedControlPrimitive<T>
      className={cn(segmentGroupVariants({ variant }), className)}
      data-follow-hover={followHover ? "" : undefined}
      data-variant={variant}
      orientation={orientation}
      {...rest}
    >
      <SegmentedControlIndicator
        className="top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width) rounded-[inherit] bg-input transition-[width,height,left,top] duration-150 ease-out group-data-disabled/segment-group:opacity-64 group-data-[variant=underline]/segment-group:bg-primary group-data-[variant=underline]/segment-group:data-[orientation=horizontal]:top-auto group-data-[variant=underline]/segment-group:data-[orientation=horizontal]:-bottom-px group-data-[variant=underline]/segment-group:data-[orientation=horizontal]:h-0.5 group-data-[variant=underline]/segment-group:data-[orientation=vertical]:w-0.5 group-data-[variant=underline]/segment-group:data-[orientation=vertical]:ltr:-left-px group-data-[variant=underline]/segment-group:data-[orientation=vertical]:rtl:right-[-1px] group-data-[variant=underline]/segment-group:data-[orientation=vertical]:rtl:left-auto pointer-events-none not-data-visible:invisible absolute -z-1 data-[activation-direction=none]:transition-none motion-reduce:transition-none"
        followHover={followHover}
      />
      {children}
    </SegmentedControlPrimitive>
  );
};

export type SegmentGroupItemProps = Omit<
  React.ComponentProps<typeof SegmentedControlItem>,
  "className"
> & {
  /** Classes for the item, merged with its own. */
  className?: string;
};

/**
 * One choice. A disabled one is skipped by the arrow keys and can't be
 * checked. On a coarse pointer its target is at least 44px tall.
 */
export const SegmentGroupItem = (props: SegmentGroupItemProps) => {
  const { className, ...rest } = props;

  return (
    <SegmentedControlItem
      className={cn(
        "rounded-[inherit] border border-transparent px-2 py-1.5 text-start text-sm focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-ring/32 data-disabled:opacity-64 group-data-[orientation=vertical]/segment-group:w-full relative inline-flex shrink-0 not-data-disabled:cursor-pointer select-none items-center justify-center whitespace-nowrap outline-none pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:inset-y-[min(0px,calc((100%-2.75rem)/2))] data-disabled:cursor-not-allowed group-data-[orientation=vertical]/segment-group:justify-start [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      {...rest}
    />
  );
};
