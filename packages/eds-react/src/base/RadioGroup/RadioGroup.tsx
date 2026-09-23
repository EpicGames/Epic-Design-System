/* eslint-disable react/no-multi-comp */

"use client";

import React from "react";
import * as RadixRadioGroup from "@radix-ui/react-radio-group";
import { type CommonProps } from "../commonProps";

export type RadioGroupProps = Omit<
  RadixRadioGroup.RadioGroupProps,
  "onValueChange" | "onChange"
> &
  CommonProps<HTMLDivElement> & {
    /** Change event handler. */
    onChange?: RadixRadioGroup.RadioGroupProps["onValueChange"];
  };

export const RadioGroup = ({ onChange, ...props }: RadioGroupProps) => (
  <RadixRadioGroup.Root {...props} onValueChange={onChange} />
);

export type RadioGroupItemProps = RadixRadioGroup.RadioGroupItemProps;

const RadioGroupItem = React.forwardRef<HTMLButtonElement, RadioGroupItemProps>(
  ({ ...props }, forwardedRef) => (
    <RadixRadioGroup.Item ref={forwardedRef} {...props} />
  )
);

RadioGroupItem.displayName = "RadioGroupItem";

const RadioGroupIndicator = (
  props: RadixRadioGroup.RadioGroupIndicatorProps
) => <RadixRadioGroup.Indicator {...props} />;

RadioGroup.Item = RadioGroupItem;
RadioGroup.Indicator = RadioGroupIndicator;

RadioGroup.displayName = "RadioGroup";
