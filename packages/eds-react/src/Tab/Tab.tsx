"use client";

import React, { lazy, type ComponentType } from "react";
import { cx } from "classix";
import { type PolymorphicProps } from "../internal/htmlProps";
import * as uiTextClasses from "../Text/variant-styles/ui.css";
import { overrideProps } from "../internal/overrideProps";
import { type TooltipProps } from "../Tooltip";
/* eslint-disable @typescript-eslint/no-explicit-any -- Type assertion needed for React 18 compatibility - lazy() has stricter types in React 18 */
const Tooltip = lazy(
  () => import("../Tooltip/Tooltip") as Promise<{ default: ComponentType<any> }>
);
/* eslint-enable @typescript-eslint/no-explicit-any */

import type { Variants } from "./Tab.css";
import * as styles from "./Tab.css";

const defaultElement = "button";
type DefaultElement = typeof defaultElement;

type TabOwnProps = {
  /** The content of the tab panel. Without content, only controlled usage is supported. */
  content?: React.ReactNode;
  /** Disabled tab. */
  disabled?: boolean;
  /** Tab label text. */
  label: React.ReactNode;
  /** Tooltip. */
  tooltip?: React.ReactNode;
  /** Custom props for the tooltip. */
  tooltipProps?: Partial<Omit<TooltipProps, "label">>;
  /**
   * The value used to identify the tab within a tab group. Should be unique within the group.
   * If not provided, the tabs will be identified by an index number according to their order (starting from 0).
   */
  value?: string | number;
  /** Tab icon. Use `Icon` component. */
  icon?: React.ReactNode;
  /** @internal */
  _size?: Variants["size"];
  /** @internal */
  _selected?: boolean;
};

const textVariantMap: Record<
  NonNullable<Variants["size"]>,
  keyof typeof uiTextClasses
> = { sm: "uiSM", md: "uiMD", lg: "uiLG" };

export type TabProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<C, TabOwnProps, "children">;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Tab: <C extends React.ElementType = DefaultElement>(
  props: TabProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function Tab<
  C extends React.ElementType,
>(
  {
    as,
    label,
    className,
    _size: size = "md",
    _selected: selected,
    icon,
    tooltip,
    tooltipProps,
    ...rootProps
  }: TabProps<C>,
  ref: typeof rootProps.ref
) {
  const Component = as || defaultElement;
  const tab = (
    <Component
      {...rootProps}
      className={cx(
        className,
        styles.tabClasses({
          size,
          selected,
        }),
        uiTextClasses[textVariantMap[size]]
      )}
      ref={ref}
      role={rootProps.content ? undefined : "tab"}
      aria-disabled={rootProps.disabled}
      tabIndex={rootProps.disabled ? -1 : rootProps.tabIndex}
    >
      {icon &&
        overrideProps(icon, {
          className: styles.icon({ size }),
        })}
      {label}
    </Component>
  );
  return tooltip ? (
    <Tooltip {...tooltipProps} label={tooltip} disabled={rootProps.disabled}>
      {tab}
    </Tooltip>
  ) : (
    tab
  );
});
