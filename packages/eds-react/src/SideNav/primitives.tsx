/* eslint-disable react/no-multi-comp */
"use client";

import { cx } from "classix";
import React from "react";
import type { IconProps } from "@epicgames/eds-react/Icon";
import type { PolymorphicProps } from "../internal/htmlProps";
import { mergeRefs } from "../internal/mergeRefs";
import { getDisabledClickHandlers } from "../internal/disabledClickHandlers";
import { SideNavRoot } from "./SideNavRoot";
import { useSideNavContext } from "./useSideNavContext";
import { useSideNavTreeDepth } from "./useSideNavTreeContext";
import { SideNavItemContent } from "./SideNavItemContent";
import * as styles from "./primitives.css";
import { useSideNavItem } from "./useSideNavItem";

const shellDefaultElement = "div";
type ShellDefaultElement = typeof shellDefaultElement;

export type SideNavShellProps<
  C extends React.ElementType = ShellDefaultElement,
> = PolymorphicProps<
  C,
  {
    /** Navigation content */
    children: React.ReactNode;
  }
>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const SideNavShell: <C extends React.ElementType = ShellDefaultElement>(
  props: SideNavShellProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function SideNavShell<
  C extends React.ElementType = ShellDefaultElement,
>(
  { as, className, children, ...props }: SideNavShellProps<C>,
  ref: typeof props.ref
) {
  const { variant, size } = useSideNavContext();
  const Component = as ?? shellDefaultElement;

  return (
    <Component
      {...props}
      ref={ref}
      className={cx(
        styles.shell({
          variant,
          size,
        }),
        className
      )}
    >
      {children}
    </Component>
  );
});

const sectionDefaultElement = "section";
type SectionDefaultElement = typeof sectionDefaultElement;

export type SideNavSectionProps<
  C extends React.ElementType = SectionDefaultElement,
> = PolymorphicProps<
  C,
  {
    children: React.ReactNode;
  }
>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const SideNavSection: <
  C extends React.ElementType = SectionDefaultElement,
>(
  props: SideNavSectionProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function SideNavSection<
  C extends React.ElementType = SectionDefaultElement,
>(
  { as, className, children, ...props }: SideNavSectionProps<C>,
  ref: typeof props.ref
) {
  const Component = as ?? sectionDefaultElement;
  return (
    <Component
      {...props}
      ref={ref}
      className={cx(styles.section, className)}
      data-sidebar="group"
    >
      {children}
    </Component>
  );
});

const menuDefaultElement = "ul";
type MenuDefaultElement = typeof menuDefaultElement;

export type SideNavMenuProps<C extends React.ElementType = MenuDefaultElement> =
  PolymorphicProps<
    C,
    {
      children: React.ReactNode;
    }
  >;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const SideNavMenu: <C extends React.ElementType = MenuDefaultElement>(
  props: SideNavMenuProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function SideNavMenu<
  C extends React.ElementType = MenuDefaultElement,
>(
  { as, className, children, ...props }: SideNavMenuProps<C>,
  ref: typeof props.ref
) {
  const Component = as ?? menuDefaultElement;
  return (
    <Component
      {...props}
      ref={ref}
      className={cx(styles.listReset, className)}
      data-sidebar="menu"
      role="list"
    >
      {children}
    </Component>
  );
});

const menuItemDefaultElement = "li";
type MenuItemDefaultElement = typeof menuItemDefaultElement;

export type SideNavMenuItemProps<
  C extends React.ElementType = MenuItemDefaultElement,
> = PolymorphicProps<
  C,
  {
    children: React.ReactNode;
  }
>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const SideNavMenuItem: <
  C extends React.ElementType = MenuItemDefaultElement,
>(
  props: SideNavMenuItemProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function SideNavMenuItem<
  C extends React.ElementType = MenuItemDefaultElement,
>(
  { as, className, children, ...props }: SideNavMenuItemProps<C>,
  ref: typeof props.ref
) {
  const Component = as ?? menuItemDefaultElement;
  return (
    <Component
      {...props}
      ref={ref}
      className={cx(styles.listReset, className)}
      data-sidebar="menu-item"
    >
      {children}
    </Component>
  );
});

const itemDefaultElement = "button";
type ItemDefaultElement = typeof itemDefaultElement;

export type SideNavItemProps<C extends React.ElementType = ItemDefaultElement> =
  PolymorphicProps<
    C,
    {
      /** Item content/label */
      children: React.ReactNode;
      /** Optional leading icon */
      icon?: React.ReactElement<IconProps>;
      /** Optional trailing content (badge, counter, etc.) */
      endAdornment?: React.ReactNode;
      /** Whether the item is currently active/selected */
      selected?: boolean;
      /** Whether the item is disabled */
      disabled?: boolean;
    }
  >;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const SideNavItem: <C extends React.ElementType = ItemDefaultElement>(
  props: SideNavItemProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function SideNavItem<
  C extends React.ElementType = ItemDefaultElement,
>(
  {
    as,
    className,
    children,
    icon,
    endAdornment,
    selected = false,
    disabled = false,
    onKeyDown,
    ...rootProps
  }: SideNavItemProps<C>,
  ref: typeof rootProps.ref
) {
  const Element = as || itemDefaultElement;
  const { size } = useSideNavContext();
  const treeDepth = useSideNavTreeDepth();
  const isInTree = treeDepth > 0;
  const itemRef = React.useRef<HTMLElement>(null);

  const { tabIndex, handleKeyDown } = useSideNavItem({
    itemRef,
    disabled,
    onKeyDown,
  });

  return (
    // @ts-expect-error Polymorphic ref type compatibility with mergeRefs
    <Element
      {...rootProps}
      ref={mergeRefs(ref, itemRef)}
      className={cx(styles.item({ selected }), className)}
      aria-current={selected ? "page" : undefined}
      aria-disabled={disabled ? true : undefined}
      disabled={Element === "button" ? disabled : undefined}
      tabIndex={tabIndex}
      data-selected={selected || undefined}
      data-polymorphic-component={as ? true : undefined}
      {...getDisabledClickHandlers(disabled)}
      onKeyDown={handleKeyDown}
    >
      {isInTree && <span className={styles.chevronSpacer} />}
      <SideNavItemContent
        icon={icon}
        endAdornment={endAdornment}
        selected={selected}
        size={size}
        classes={{
          iconWrapper: styles.itemIconWrapper,
          label: styles.itemLabel,
          endAdornmentWrapper: styles.itemEndAdornmentWrapper,
        }}
      >
        {children}
      </SideNavItemContent>
    </Element>
  );
});

export default {
  SideNavRoot,
  SideNavShell,
  SideNavSection,
  SideNavMenu,
  SideNavMenuItem,
  SideNavItem,
};
