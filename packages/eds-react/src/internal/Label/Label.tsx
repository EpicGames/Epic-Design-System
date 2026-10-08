import React from "react";
import { cx } from "classix";
import { Text } from "../../Text";
import { type TextVariantType } from "../../Text/Text.css";
import { labelOwnClasses, type AsteriskVariants } from "./labelConstruction";

export const Label = React.forwardRef(function Label(
  {
    as = "label",
    asteriskColor = "warning",
    children,
    className,
    required,
    variant = "uiSM",
    ...props
  }: React.ComponentPropsWithoutRef<typeof Text> & {
    required?: boolean;
    asteriskColor?: AsteriskVariants["color"];
    /**
     * Render as a `<label>` (default) or `<span>`. Use `"span"` when this
     * component would be nested inside another `<label>` to avoid invalid
     * HTML; pair with `aria-labelledby` on the input for accessibility.
     */
    as?: "label" | "span";
  },
  ref: React.Ref<HTMLLabelElement | HTMLSpanElement>
) {
  if (!children) return null;

  return (
    <Text
      variant={variant as TextVariantType}
      as={as}
      className={cx(labelOwnClasses.root, className as string)} // Need to typecast due to some TS weirdness
      {...props}
      ref={ref}
    >
      {children}
      {required && (
        <span
          aria-hidden
          className={labelOwnClasses.asterisk({ color: asteriskColor })}
        >
          {" *"}
        </span>
      )}
    </Text>
  );
});
