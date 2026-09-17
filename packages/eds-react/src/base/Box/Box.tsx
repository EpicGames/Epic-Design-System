import React from "react";

const defaultElement = "div";
type DefaultElement = typeof defaultElement;

/** @deprecated */
export type BoxProps<Component extends React.ElementType> = Omit<
  React.ComponentPropsWithRef<Component>,
  "as"
> & {
  /** Specify how the component itself should be rendered. Make sure to apply all props to the root node and render children appropriately */
  as?: Component;
};

export type PolymorphicProps<
  Component extends React.ElementType = DefaultElement,
  OwnProps = object,
  RemovedProps extends string = "",
> = Omit<
  React.ComponentPropsWithRef<Component>,
  "as" | keyof OwnProps | RemovedProps
> & {
  /** Specify how the component itself should be rendered. Make sure to apply all props to the root node and render children appropriately */
  as?: Component;
} & Omit<OwnProps, "as">;

/** @deprecated */
// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Box: <C extends React.ElementType = DefaultElement>(
  props: BoxProps<C>
) => React.ReactElement | null = React.forwardRef(function Box<
  C extends React.ElementType,
>({ as, ...props }: BoxProps<C>, ref: typeof props.ref) {
  const Component = as || defaultElement;
  return <Component {...props} ref={ref} />;
});
