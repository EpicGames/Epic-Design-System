import React from "react";
import { cx } from "classix";
import type { PolymorphicProps } from "../internal/htmlProps";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Text");
import { textConstruction } from "./textConstruction";
import type { TextColorType, TextVariantType, Variants } from "./Text.css";

type DefaultElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";

const VariantMap: Record<TextVariantType, React.ElementType> = {
  heading4XL: "h1",
  heading3XL: "h1",
  heading2XL: "h2",
  headingXL: "h3",
  headingLG: "h4",
  headingMD: "h5",
  headingSM: "h6",
  paragraph2XL: "p",
  paragraphXL: "p",
  paragraphLG: "p",
  paragraphMD: "p",
  paragraphSM: "p",
  paragraphXS: "p",
  uiLG: "span",
  uiMD: "span",
  uiSM: "span",
  uiXS: "span",
  uiLGTabular: "span",
  uiMDTabular: "span",
  uiSMTabular: "span",
  uiXSTabular: "span",
  uiLGMedium: "span",
  uiMDMedium: "span",
  uiSMMedium: "span",
  uiXSMedium: "span",
  uiLGBold: "span",
  uiMDBold: "span",
  uiSMBold: "span",
  uiXSBold: "span",
  eyebrowLG: "span",
  eyebrowMD: "span",
  eyebrowSM: "span",
  "code-block": "pre",
  "code-inline": "code",
  list2XL: "ul",
  listXL: "ul",
  listLG: "ul",
  listMD: "ul",
  listSM: "ul",
  listXS: "ul",
  inherit: "span",
};
type OwnProps = {
  /** The variant. */
  variant: TextVariantType;
  /**
   * The color.
   * @default "primary"
   */
  color?: TextColorType;
  /**
   * Adds default bottom margin for paragraphs.
   * @default false
   */
  marginBlockEnd?: boolean;
  /**
   * Hide text overflow or use ellipsis truncation.
   */
  overflow?: Variants["overflow"];
  /**
   * Adds `white-space: nowrap` CSS rule.
   */
  noWrap?: Variants["noWrap"];
};
export type TextProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<C, OwnProps>;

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
        textConstruction.root({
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
