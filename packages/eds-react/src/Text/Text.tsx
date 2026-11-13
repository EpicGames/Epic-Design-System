import React from "react";
import { cx } from "classix";
import type { PolymorphicProps } from "../internal/htmlProps";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Text");
import { textOwnClasses } from "./textConstruction";
import type { TextVariantType } from "./Text.css";
import type { TextOwnProps, DefaultElement } from "./TextOwnProps";
import { TextVariantMap } from "./textVariantMap";

const VariantMap: Record<TextVariantType, React.ElementType> = TextVariantMap;

export type TextProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<C, TextOwnProps>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Text: <C extends React.ElementType = DefaultElement>(
  props: TextProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function Text<
  C extends React.ElementType,
>(
  {
    as,
    children,
    className,
    color = "primary",
    marginBlockEnd = false,
    noWrap,
    overflow,
    variant,
    ...props
  }: TextProps<C>,
  ref: typeof props.ref
) {
  if (marginBlockEnd && !variant.startsWith("paragraph"))
    logger.error("`marginBlockEnd` is supported only in paragraphs.");
  const Component = as || VariantMap[variant];
  return (
    <Component
      className={cx(
        textOwnClasses.root({
          variant,
          color,
          marginBlockEnd,
          noWrap: !!noWrap,
          overflow,
        }),
        className
      )}
      ref={ref}
      {...props}
    >
      {variant === "code-block" ? <code>{children}</code> : children}
    </Component>
  );
});
