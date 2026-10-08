/* eslint-disable react/no-multi-comp */
import React from "react";
import * as RadixSwitch from "@radix-ui/react-switch";
import { cx } from "classix";
import { type CommonProps } from "../commonProps";
import { baseSwitchConstruction } from "./baseSwitchConstruction";

export type SwitchProps = Omit<
  RadixSwitch.SwitchProps,
  "checked" | "defaultChecked" | "onCheckedChange" | "asChild" | "onChange"
> &
  CommonProps<HTMLButtonElement> & {
    /** Checked */
    checked: boolean;
    /** Change event handler. */
    onChange?: RadixSwitch.SwitchProps["onCheckedChange"];
  };

export const Switch = ({ onChange, ...props }: SwitchProps) => (
  <RadixSwitch.Root
    {...props}
    className={cx(baseSwitchConstruction.root, props.className)}
    onCheckedChange={onChange}
  />
);

const SwitchThumb = (props: RadixSwitch.SwitchThumbProps) => (
  <RadixSwitch.Thumb
    {...props}
    className={cx(baseSwitchConstruction.thumb, props.className)}
  />
);

Switch.Thumb = SwitchThumb;

Switch.displayName = "Switch";
