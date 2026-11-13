"use client";

import React from "react";
import { cx } from "classix";
import {
  Button as BaseButton,
  type ButtonProps as BaseButtonProps,
  type CreateButtonProps,
  type DefaultElement,
  defaultElement,
} from "../base/Button";
import { useLocalization } from "../internal/useLocalization";
import { iconButtonOwnClasses } from "./iconButtonConstruction";
import type { IconButtonOwnProps } from "./IconButtonOwnProps";

export type IconButtonProps<C extends React.ElementType = DefaultElement> =
  CreateButtonProps<
    C,
    IconButtonOwnProps<React.ReactNode>,
    "iconPosition" | "fullWidth"
  >;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const IconButton: <C extends React.ElementType = DefaultElement>(
  props: IconButtonProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function IconButton<
  C extends React.ElementType = DefaultElement,
>(
  {
    className,
    iconColor = "primary",
    round = false,
    variant = "solid",
    _componentName: componentName = "IconButton",
    ...rootProps
  }: IconButtonProps<C>,
  ref: IconButtonProps["ref"]
) {
  const { loadingLabel } = useLocalization("IconButton", rootProps);

  return (
    <BaseButton
      as={defaultElement}
      loadingLabel={loadingLabel}
      {...(rootProps as BaseButtonProps<C>)}
      componentName={componentName}
      className={cx(
        iconButtonOwnClasses.root({ iconColor, round, variant }),
        className
      )}
      ref={ref}
    />
  );
});
