"use client";

import React from "react";
import { cx } from "classix";
import { type DefaultElement } from "../base/Button";
import { IconButton, type IconButtonProps } from "../IconButton";
import * as styles from "./ActionIconButton.css";

export type ActionIconButtonProps<
  C extends React.ElementType = DefaultElement,
> = Omit<
  IconButtonProps<C>,
  "variant" | "round" | "loading" | "loadingLabel" | "_componentName"
>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const ActionIconButton: <C extends React.ElementType = DefaultElement>(
  props: ActionIconButtonProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function ActionIconButton<
  C extends React.ElementType = DefaultElement,
>(props: ActionIconButtonProps<C>, ref: typeof props.ref) {
  const { iconColor, className, ...rootProps } = props;
  return (
    <IconButton
      iconColor={iconColor}
      {...(rootProps as IconButtonProps<C>)}
      _componentName="ActionIconButton"
      variant="ghost"
      className={cx(styles.root({ iconColor }), className)}
      ref={ref}
    />
  );
});
