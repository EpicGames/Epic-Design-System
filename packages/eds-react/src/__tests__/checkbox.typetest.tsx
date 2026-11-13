"use client";

import React from "react";
import { expectAssignable, expectError, expectType } from "tsd-lite";
import Checkbox, { type CheckboxProps } from "@epicgames/eds-react/Checkbox";
import type { CheckboxOwnProps } from "@epicgames/eds-react/ownProps/Checkbox";
import type { CheckboxProps as BaseCheckboxProps } from "../base/Checkbox";
import type { SizeVariant } from "../Checkbox/checkboxConstruction";
import type { Props } from "../internal/htmlProps";

type OriginalProps<
  State extends boolean | "indeterminate" = boolean | "indeterminate",
> = Props<
  "div",
  {
    label?: React.ReactNode;
    description?: React.ReactNode;
    "aria-hidden"?: boolean;
    "aria-labelledby"?: string;
    "aria-label"?: string;
    "aria-describedby"?: string;
    buttonProps?: Omit<
      React.ComponentPropsWithoutRef<"button">,
      | "aria-labelledby"
      | "aria-label"
      | "aria-describedby"
      | "disabled"
      | "value"
      | "role"
      | "type"
      | "aria-checked"
      | "data-state"
      | "data-disabled"
    >;
    size?: "sm" | "md" | "lg";
    checked?: State;
    defaultChecked?: State;
    onChange?: (checked: State) => void;
  } & Pick<BaseCheckboxProps, "disabled" | "name" | "value">
>;

declare const current: CheckboxProps;
declare const original: OriginalProps;
expectAssignable<OriginalProps>(current);
expectAssignable<CheckboxProps>(original);
expectType<string | number | readonly string[] | undefined>(current.value);
declare const shared: CheckboxOwnProps<string, boolean>;
expectType<string | undefined>(shared.label);
expectType<boolean | undefined>(shared.checked);
expectType(
  <Checkbox checked={false} onChange={value => expectType<false>(value)} />
);
expectType(
  <Checkbox<boolean | "indeterminate"> checked="indeterminate" value={0} />
);
expectType(
  <Checkbox value={["a", "b"]} ref={React.createRef<HTMLDivElement>()} />
);
expectError(<Checkbox<boolean> checked="indeterminate" />);
expectError(<Checkbox size={false} />);
expectError(<Checkbox buttonProps={{ value: "x" }} />);

declare const sharedSize: CheckboxOwnProps<React.ReactNode>["size"];
expectType<SizeVariant>(sharedSize);
