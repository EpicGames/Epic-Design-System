import React from "react";
import type { PolymorphicProps } from "../Box";

const defaultElement = "a";
type DefaultElement = typeof defaultElement;

type LinkOwnProps = {
  /** Makes the link open in a new tab. Use when linking to another website. */
  external?: boolean;
};

export type LinkProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<C, LinkOwnProps>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Link: <C extends React.ElementType = DefaultElement>(
  props: LinkProps<C>
) => React.ReactElement | null = React.forwardRef(function Link<
  C extends React.ElementType = DefaultElement,
>({ as, external = false, ...props }: LinkProps<C>, ref: typeof props.ref) {
  const Component = as || defaultElement;
  return (
    <Component target={external ? "_blank" : undefined} ref={ref} {...props} />
  );
});
