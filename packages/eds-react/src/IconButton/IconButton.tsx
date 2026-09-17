"use client";

import React from "react";
import { cx } from "classix";
import { solid as solidClass, ghost as ghostClass } from "../Button/variants";
import {
  Button as BaseButton,
  type ButtonProps as BaseButtonProps,
  type CreateButtonProps,
  type DefaultElement,
  defaultElement,
} from "../base/Button";
import { useLocalization } from "../internal/useLocalization";
import * as styles from "./IconButton.css";

type IconButtonOwnProps = {
  /**
   * The variant of the IconButton.
   * @default "solid"
   */
  variant?: "solid" | "ghost";
  /** Icon. */
  icon: React.ReactNode;
  /**
   * The color of the icon.
   * @default "primary"
   */
  iconColor?: "primary" | "secondary";
  /**
   * Whether the IconButton has a round shape.
   * @default false
   */
  round?: boolean;
  /** @internal Component name for logging purposes */
  _componentName?: string;
};

export type IconButtonProps<C extends React.ElementType = DefaultElement> =
  CreateButtonProps<C, IconButtonOwnProps, "iconPosition" | "fullWidth">;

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
        styles.iconButtonClasses({ iconColor, round }),
        variant === "solid" ? solidClass : ghostClass,
        className
      )}
      ref={ref}
    />
  );
});
