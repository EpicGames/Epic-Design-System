import React from "react";
import { cx } from "classix";
import { type PolymorphicProps } from "../internal/htmlProps";
import { getDisabledClickHandlers } from "../internal/disabledClickHandlers";
import {
  UiXIconXL,
  UiXIconLG,
  UiXIconMD,
  UiXIconSM,
  UiXIconXS,
  UiXIcon2XS,
} from "../internal/XIcon";
import { xButtonOwnClasses, type Variants } from "./xButtonConstruction";

const defaultElement = "button";
type DefaultElement = typeof defaultElement;

export type XButtonProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<
    C,
    Omit<Variants, "size"> & {
      disabled?: boolean;
      /**
       * Size. Pass `false` to remove the built-in size styles so they can be
       * driven responsively via `className`. The icon still renders, at the
       * default size's artwork, for you to scale.
       * @default "sm"
       */
      size?: Variants["size"] | false;
    },
    "children"
  >;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const XButton: <C extends React.ElementType = DefaultElement>(
  props: XButtonProps<C>
) => React.ReactElement | null = React.forwardRef(function XButton<
  C extends React.ElementType = DefaultElement,
>(
  {
    as = defaultElement as C,
    className,
    size = "sm",
    disabled,
    noDisabledOpacity = false,
    inverse = false,
    variant = "ghost",
    ...rootProps
  }: XButtonProps<C>,
  ref: typeof rootProps.ref
) {
  const Component = as;
  // `size={false}` opts out of the built-in size styles for responsive use.
  const sizeVariant = size === false ? undefined : size;
  return (
    // @ts-ignore Polymorphic props not assignable to generic element type
    <Component
      type={as === "button" ? "button" : undefined}
      disabled={as === "div" || as === "span" ? undefined : disabled}
      data-disabled={disabled}
      formNoValidate={as !== "button" ? undefined : true}
      className={cx(
        className,
        xButtonOwnClasses.root({ size, inverse, variant, noDisabledOpacity })
      )}
      {...rootProps}
      {...getDisabledClickHandlers(disabled)}
      ref={ref}
    >
      {/* The glyph is artwork rather than geometry, so an opted-out button
          still renders one, at the default size, for the consumer to scale. */}
      {icons[sizeVariant ?? "sm"]}
    </Component>
  );
});

const icons = {
  xl: <UiXIconXL className={xButtonOwnClasses.icon} />,
  lg: <UiXIconLG className={xButtonOwnClasses.icon} />,
  md: <UiXIconMD className={xButtonOwnClasses.icon} />,
  sm: <UiXIconSM className={xButtonOwnClasses.icon} />,
  xs: <UiXIconXS className={xButtonOwnClasses.icon} />,
  xxs: <UiXIcon2XS className={xButtonOwnClasses.icon} />,
};
