"use client";

import { cx } from "classix";
import React from "react";
import type { PolymorphicProps } from "../internal/htmlProps";
import { mergeRefs } from "../internal/mergeRefs";
import { FocusScopeProvider } from "../internal/FocusScope";
import type { SideNavSize, SideNavVariant } from "./primitives.css";
import * as styles from "./primitives.css";
import { SideNavContext, SideNavNavigationContext } from "./useSideNavContext";
import { useSideNavNavigation } from "./useSideNavNavigation";

const sideNavDefaultElement = "nav";
type SideNavDefaultElement = typeof sideNavDefaultElement;

export type SideNavProps<C extends React.ElementType = SideNavDefaultElement> =
  PolymorphicProps<
    C,
    {
      /** Navigation content */
      children: React.ReactNode;
      /**
       * ARIA label for the navigation (required)
       */
      "aria-label": string;
      /**
       * Visual variant for navigation styling
       * @default "contained"
       */
      variant?: SideNavVariant;
      /**
       * Size preset for navigation
       * @default "standard"
       */
      size?: SideNavSize;
    }
  >;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const SideNavRoot: <C extends React.ElementType = SideNavDefaultElement>(
  props: SideNavProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function SideNavRoot<
  C extends React.ElementType = SideNavDefaultElement,
>(
  {
    as,
    className,
    children,
    variant = "contained",
    size = "standard",
    ...rootProps
  }: SideNavProps<C>,
  ref: typeof rootProps.ref
) {
  const Element = as || sideNavDefaultElement;
  const { navRef, ...navigation } = useSideNavNavigation();

  const contextValue = React.useMemo(
    () => ({ variant, size }),
    [variant, size]
  );

  return (
    <SideNavContext.Provider value={contextValue}>
      <SideNavNavigationContext.Provider value={navigation}>
        <FocusScopeProvider scopeRef={navRef}>
          <Element
            ref={mergeRefs(ref, navRef)}
            className={cx(styles.root, className)}
            {...rootProps}
          >
            {children}
          </Element>
        </FocusScopeProvider>
      </SideNavNavigationContext.Provider>
    </SideNavContext.Provider>
  );
});
