import type { Variants, TextColorType, TextVariantType } from "./Text.css";

export type TextOwnProps = {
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

export type DefaultElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span";
