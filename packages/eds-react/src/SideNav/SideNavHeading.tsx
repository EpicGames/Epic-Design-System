"use client";

import React from "react";
import { cx } from "classix";
import Text from "@epicgames/eds-react/Text";
import type { PolymorphicProps } from "../internal/htmlProps";
import * as styles from "./SideNavHeading.css";

const defaultElement = "header";
type DefaultElement = typeof defaultElement;

export type SideNavHeadingProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<
    C,
    {
      /** Heading text */
      label: React.ReactNode;
      /**
       * Heading element type for semantic hierarchy
       * @default "h2"
       */
      headerAs?: React.ElementType;
      /** Optional end adornment (icon, button, etc.) */
      endAdornment?: React.ReactNode;
    }
  >;
// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const SideNavHeading: <C extends React.ElementType = DefaultElement>(
  props: SideNavHeadingProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function SideNavHeading<
  C extends React.ElementType = DefaultElement,
>(
  {
    as,
    className,
    label,
    headerAs = "h2",
    endAdornment,
    ...rootProps
  }: SideNavHeadingProps<C>,
  ref: typeof rootProps.ref
) {
  const Element = as || defaultElement;

  return (
    <Element
      ref={ref}
      className={cx(styles.headingContainer, className)}
      {...rootProps}
    >
      <Text
        variant="uiLGBold"
        as={headerAs}
        color="primary"
        className={styles.label}
      >
        {label}
      </Text>
      {endAdornment}
    </Element>
  );
});
