"use client";

import React from "react";
import { cx } from "classix";
import { useLocalization } from "../internal/useLocalization";
import {
  type ButtonProps as BaseButtonProps,
  type CreateButtonProps,
  type DefaultElement,
  Button as BaseButton,
} from "../base/Button";
import { buttonOwnClasses, type Variant } from "./buttonConstruction";

type ButtonOwnProps = {
  /**
   * Button variant.
   * @default "cta"
   */
  variant?: Variant;
};

export type ButtonProps<C extends React.ElementType = DefaultElement> =
  CreateButtonProps<C, ButtonOwnProps>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Button: <C extends React.ElementType = DefaultElement>(
  props: ButtonProps<C>
) => React.ReactElement | null = React.forwardRef(function Button<
  C extends React.ElementType = DefaultElement,
>(
  { className, variant = "cta", as, ...rootProps }: ButtonProps<C>,
  ref: ButtonProps["ref"]
) {
  const { loadingLabel } = useLocalization("Button", rootProps);

  return (
    <BaseButton
      loadingLabel={loadingLabel}
      {...(rootProps as BaseButtonProps<C>)}
      as={as}
      componentName="Button"
      className={cx(
        buttonOwnClasses.root,
        buttonOwnClasses.variant[variant],
        className
      )}
      ref={ref}
    />
  );
});
