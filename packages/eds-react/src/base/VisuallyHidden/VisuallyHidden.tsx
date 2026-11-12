import { cx } from "classix";
import React from "react";
import type { PolymorphicProps } from "../Box";
import { visuallyHiddenOwnClasses } from "./visuallyHiddenConstruction";

const defaultElement = "span";
type DefaultElement = typeof defaultElement;

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface VisuallyHiddenOwnProps {}

export type VisuallyHiddenProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<C, VisuallyHiddenOwnProps>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const VisuallyHidden: <C extends React.ElementType = DefaultElement>(
  props: VisuallyHiddenProps<C>
) => React.ReactElement | null = React.forwardRef(function VisuallyHidden<
  C extends React.ElementType = DefaultElement,
>({ as, ...props }: VisuallyHiddenProps<C>, ref: typeof props.ref) {
  const Component = as || defaultElement;
  return (
    <Component
      {...props}
      ref={ref}
      className={cx(visuallyHiddenOwnClasses.root, props.className)}
    />
  );
});
