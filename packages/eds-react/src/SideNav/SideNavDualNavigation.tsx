"use client";

import { cx } from "classix";
import React from "react";
import type { PolymorphicProps } from "../internal/htmlProps";
import * as styles from "./SideNavDualNavigation.css";

const defaultElement = "div";
type DefaultElement = typeof defaultElement;

export type SideNavDualNavigationProps<
  C extends React.ElementType = DefaultElement,
> = PolymorphicProps<
  C,
  {
    /**
     * Expects exactly two `SideNavRoot` children: a narrow (parent) nav
     * followed by a standard floating (child) nav.
     */
    children: React.ReactNode;
  }
>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const SideNavDualNavigation: <
  C extends React.ElementType = DefaultElement,
>(
  props: SideNavDualNavigationProps<C>
) => React.ReactElement | null = React.forwardRef(
  // @ts-expect-error Argument type mismatch in forwardRef
  function SideNavDualNavigation<C extends React.ElementType = DefaultElement>(
    { as, className, children, ...rootProps }: SideNavDualNavigationProps<C>,
    ref: typeof rootProps.ref
  ) {
    const Component = as || defaultElement;

    return (
      <Component
        ref={ref}
        className={cx(styles.dualNavigation, className)}
        {...rootProps}
      >
        {children}
      </Component>
    );
  }
);
