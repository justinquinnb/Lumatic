"use client";

import {
  NumberInputControl,
  NumberInputDecrement as NumberInputDecrementPrimitive,
  NumberInputGroup as NumberInputGroupPrimitive,
  NumberInputIncrement as NumberInputIncrementPrimitive,
  NumberInput as NumberInputPrimitive,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from "@ui-sdk/react/number-input";
import { MinusIcon, MoveHorizontalIcon, PlusIcon } from "lucide-react";
import type React from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { FieldLabel } from "@/components/ui/field";
import { inputClassName } from "@/components/ui/input";
import { inputGroupVariants } from "@/components/ui/input-group";

export {
  createNumberInputController,
  type NumberInputController,
  type NumberInputValueChangeReason,
} from "@ui-sdk/react/number-input";

/*
 * UI SDK's number input: it holds a number (or `null` while empty), shows it
 * formatted, steps it with the keys, the buttons, the wheel and a scrub, and
 * submits the bare number through a hidden input. Inside a `Field` it takes
 * the field's label, description and invalid state. The group is the Input
 * Group's field, its buttons the group's buttons; a style draws them through
 * their hooks.
 */

/** A part's props with a class string, merged with the part's own classes. */
type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type NumberInputProps = WithClassName<
  React.ComponentProps<typeof NumberInputPrimitive>
> & {
  /**
   * The field's height: `sm` is 28px, `md` 32px and `lg` 36px.
   *
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
};

export const NumberInput = (props: NumberInputProps) => {
  const { className, size = "md", ...rest } = props;

  return (
    <NumberInputPrimitive
      className={cn(
        "gap-2 group/number-input flex w-full flex-col items-start",
        className
      )}
      data-size={size}
      {...rest}
    />
  );
};

/** The field: the input with its buttons, drawn as an Input Group. */
export const NumberInputGroup = (
  props: WithClassName<React.ComponentProps<typeof NumberInputGroupPrimitive>>
) => {
  const { className, ...rest } = props;

  return (
    <NumberInputGroupPrimitive
      className={cn(
        inputGroupVariants(),
        "text-base shadow-xs/5 group-data-[size=lg]/number-input:h-9 group-data-[size=sm]/number-input:h-7 has-disabled:[&:not(:has([data-slot=input-group-control]:disabled))]:bg-transparent has-disabled:[&:not(:has([data-slot=input-group-control]:disabled))]:opacity-100 dark:has-disabled:[&:not(:has([data-slot=input-group-control]:disabled))]:bg-input/30",
        // Between two buttons, the number sits in the middle.
        "has-data-[slot=number-input-decrement]:has-data-[slot=number-input-increment]:*:data-[slot=input-group-control]:text-center",
        className
      )}
      {...rest}
    />
  );
};

/** The text field, which shows the formatted number and takes typing. */
export const NumberInputInput = (
  props: WithClassName<React.ComponentProps<typeof NumberInputControl>>
) => {
  const { className, ...rest } = props;

  return (
    <NumberInputControl
      className={cn(
        inputClassName,
        "rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent flex-1 tabular-nums",
        className
      )}
      // The styles ring the group while its control has focus, by this slot.
      render={<input data-slot="input-group-control" />}
      {...rest}
    />
  );
};

/** A step button: drawn as the group's icon buttons, at least 44px under a finger. */
const stepperClassName = cn(
  buttonVariants({ size: "icon-xs", variant: "ghost" }),
  "gap-2 text-sm size-6 rounded-[calc(var(--radius)-3px)] p-0 has-[>svg]:p-0 h-full w-8 rounded-none text-foreground first:rounded-s-[calc(var(--radius-lg)-1px)] last:rounded-e-[calc(var(--radius-lg)-1px)] [&.cn-button_svg:not([class*='size-'])]:size-4 flex items-center shadow-none"
);

type StepperProps = WithClassName<
  React.ComponentProps<typeof NumberInputDecrementPrimitive>
>;

/** Steps down once, then repeats while held. Out of the tab order: ArrowDown does the same. */
export const NumberInputDecrement = (props: StepperProps) => {
  const { className, children, ...rest } = props;

  return (
    <NumberInputDecrementPrimitive
      aria-label="Decrement"
      className={cn(stepperClassName, className)}
      data-size="icon-xs"
      data-variant="ghost"
      {...rest}
    >
      {children ?? <MinusIcon aria-hidden="true" />}
    </NumberInputDecrementPrimitive>
  );
};

/** Steps up once, then repeats while held. Out of the tab order: ArrowUp does the same. */
export const NumberInputIncrement = (props: StepperProps) => {
  const { className, children, ...rest } = props;

  return (
    <NumberInputIncrementPrimitive
      aria-label="Increment"
      className={cn(stepperClassName, className)}
      data-size="icon-xs"
      data-variant="ghost"
      {...rest}
    >
      {children ?? <PlusIcon aria-hidden="true" />}
    </NumberInputIncrementPrimitive>
  );
};

/**
 * The field's label as a handle: drag it sideways to change the value, or
 * press it to focus the input. In a `Field`, the label names the input.
 */
export const NumberInputScrubber = (
  props: WithClassName<
    Omit<React.ComponentProps<typeof NumberInputScrubArea>, "children">
  > & {
    /** The label's text. */
    children?: React.ReactNode;
  }
) => {
  const { className, children, ...rest } = props;

  return (
    <NumberInputScrubArea
      className={cn(
        "flex cursor-ew-resize touch-none select-none",
        className
      )}
      {...rest}
    >
      <FieldLabel className="cursor-ew-resize">{children}</FieldLabel>
      {/* The pointer is locked and hidden while it scrubs: this stands in,
          in the page's body, centred on the pointer. */}
      <NumberInputScrubAreaCursor className="-ms-2 -mt-2 drop-shadow-sm [&_svg]:size-4">
        <MoveHorizontalIcon aria-hidden="true" />
      </NumberInputScrubAreaCursor>
    </NumberInputScrubArea>
  );
};
