"use client";

import React from "react";
import { cx } from "classix";
import type { IconProps } from "../../Icon/Icon";
import { IndicatorCircular } from "../../ProgressIndicator/IndicatorCircular";
import { DevConsole } from "../../internal/devConsole";
import { getDisabledClickHandlers } from "../../internal/disabledClickHandlers";
import type { PolymorphicProps } from "../../internal/htmlProps";
import { overrideProps } from "../../internal/overrideProps";
import { useLocalization } from "../../internal/useLocalization";
import {
  baseButtonConstruction,
  type Variants,
} from "./baseButtonConstruction";

const logger = new DevConsole("Button");

export const defaultElement = "button";
export type DefaultElement = typeof defaultElement;

type ButtonOwnProps = {
  /**
   * Size. Set to `false` to opt out of built-in size styling for custom responsive sizing.
   * @default "md"
   */
  size?: Variants["size"] | false;
  /** Icon element to render. */
  icon?: React.ReactNode;
  /**
   * Position of the icon relative to the label.
   * @default "start"
   */
  iconPosition?: "start" | "end";
  /**
   * Whether the button stretches to fill its container.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Whether the button is in a loading state.
   * @default false
   */
  loading?: boolean;
  /** Accessible label to announce while loading. */
  loadingLabel?: string;
  /** @internal Component name for logging purposes. */
  componentName?: string;
};

export type ButtonProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<C, ButtonOwnProps>;

export type CreateButtonProps<
  C extends React.ElementType,
  OwnProps = object,
  RemoveProps extends string = "",
> = PolymorphicProps<
  C,
  Omit<ButtonOwnProps, keyof OwnProps | RemoveProps | "componentName"> &
    OwnProps,
  RemoveProps
>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Button: <C extends React.ElementType = DefaultElement>(
  props: ButtonProps<C>
) => React.ReactElement | null = React.forwardRef(function Button<
  C extends React.ElementType = DefaultElement,
>(
  {
    as,
    className,
    children,
    size = "md",
    icon,
    iconPosition = "start",
    fullWidth,
    loading,
    loadingLabel: _loadingLabel,
    disabled,
    componentName,
    ...rootProps
  }: ButtonProps<C>,
  ref: ButtonProps["ref"]
) {
  const Component = as || defaultElement;
  const isButton = !as || as === "button";

  const { loadingLabel } = useLocalization("Button", {
    loadingLabel: _loadingLabel,
    ...rootProps,
  });

  // Cast for dynamic property access on generic rootProps
  const props = rootProps as Record<string, unknown>;

  // Resolve aria-disabled from props or loading state
  const ariaDisabled =
    props["aria-disabled"] === true ||
    props["aria-disabled"] === "true" ||
    loading
      ? true
      : undefined;

  // Icon normalization — add icon class
  const iconElement = icon as React.ReactElement<IconProps> | undefined;
  const normalizedIcon = overrideProps<IconProps>(icon, {
    className: cx(baseButtonConstruction.icon, iconElement?.props?.className),
  });

  // Auto-detect icon position
  const resolvedIconPosition: Variants["iconPosition"] = icon
    ? children
      ? iconPosition
      : "alone"
    : "none";

  // Dev console warnings
  if (componentName) logger.setName(componentName);

  if (loading && !loadingLabel) {
    logger.error(
      "Provide an accessible `loadingLabel` when `loading` is true."
    );
  }

  if (fullWidth && resolvedIconPosition === "alone") {
    logger.error("`fullWidth` prop is not supported for icon only buttons.");
  }

  if (resolvedIconPosition === "alone") {
    const hasAccessibleLabel =
      props["aria-label"] ||
      props["aria-labelledby"] ||
      props["data-tooltip-trigger"] !== undefined ||
      props["aria-hidden"];
    if (!hasAccessibleLabel) {
      logger.error(
        "If you don't have a visible label, wrap the button in a Tooltip or provide `aria-label`."
      );
    }
  }

  // Disabled click suppression
  const disabledClickHandlers = getDisabledClickHandlers(
    disabled || ariaDisabled
  );

  // Form integration
  const type = isButton ? (props.type as string) || "button" : undefined;
  const formNoValidate = type === "submit" ? true : undefined;

  // TabIndex logic: default 0 (Safari fix), -1 for disabled non-button elements
  const tabIndex =
    (props.tabIndex as number | undefined) ??
    (!isButton && (disabled || ariaDisabled) ? -1 : 0);

  const componentProps = {
    disabled: isButton ? disabled : undefined,
    "aria-disabled": ariaDisabled ? ("true" as const) : undefined,
    type,
    formNoValidate,
    tabIndex,
    "data-polymorphic-component": !isButton ? true : undefined,
    ...rootProps,
    ...disabledClickHandlers,
    ref,
    className: cx(
      baseButtonConstruction.root({
        size,
        fullWidth,
        iconPosition: resolvedIconPosition,
        loading,
      }),
      className
    ),
    "aria-label":
      loading && loadingLabel
        ? loadingLabel
        : (props["aria-label"] as string | undefined),
  };

  return (
    <Component {...(componentProps as React.ComponentPropsWithRef<C>)}>
      {(resolvedIconPosition === "start" || resolvedIconPosition === "alone") &&
        normalizedIcon}
      {children !== undefined && (
        <span className={baseButtonConstruction.label}>{children}</span>
      )}
      {resolvedIconPosition === "end" && normalizedIcon}
      {loading && (
        <IndicatorCircular
          className={baseButtonConstruction.loadingIndicator}
          role="progressbar"
          aria-hidden
          max={100}
        />
      )}
    </Component>
  );
});
