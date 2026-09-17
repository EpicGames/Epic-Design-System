import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { globalStyle } from "@vanilla-extract/css";
import { spacingResetStyles } from "../internal/0-baseStyles.css";
import { themeVars } from "../theme";
import { textVariants } from "./variant-styles";

export const textClasses = recipe({
  base: spacingResetStyles,
  variants: {
    variant: {
      ...textVariants,
      inherit: {},
    },
    color: {
      // Should support the same colors as Icon
      primary: { color: themeVars.color.foreground.primary },
      secondary: { color: themeVars.color.foreground.secondary },
      success: { color: themeVars.color.foreground.success },
      warning: { color: themeVars.color.foreground.warning },
      critical: { color: themeVars.color.foreground.critical },
      select: { color: themeVars.color.foreground.accent },
      onAccent: { color: themeVars.color.foreground.inverse },
    },
    marginBlockEnd: {
      true: {},
      false: {},
    },
    noWrap: {
      true: {
        whiteSpace: "nowrap",
      },
    },
    overflow: {
      hidden: {
        overflow: "hidden",
      },
      ellipsis: {
        overflow: "hidden",
        textOverflow: "ellipsis",
      },
    },
  },
  compoundVariants: [
    {
      variants: { variant: "paragraph2XL", marginBlockEnd: true },
      style: { marginBlockEnd: themeVars.size.dimension[40] },
    },
    {
      variants: { variant: "paragraphXL", marginBlockEnd: true },
      style: { marginBlockEnd: themeVars.size.dimension[40] },
    },
    {
      variants: { variant: "paragraphLG", marginBlockEnd: true },
      style: { marginBlockEnd: themeVars.size.dimension[32] },
    },
    {
      variants: { variant: "paragraphMD", marginBlockEnd: true },
      style: { marginBlockEnd: themeVars.size.dimension[24] },
    },
    {
      variants: { variant: "paragraphSM", marginBlockEnd: true },
      style: { marginBlockEnd: themeVars.size.dimension[20] },
    },
    {
      variants: { variant: "paragraphXS", marginBlockEnd: true },
      style: { marginBlockEnd: themeVars.size.dimension[16] },
    },
  ],
});

export type Variants = NonNullable<RecipeVariants<typeof textClasses>>;
export type TextColorType = NonNullable<Variants["color"]>;
export type TextVariantType = NonNullable<Variants["variant"]>;

// Style icons inside text elements and paragraphs, has to be here to avoid circular dep
globalStyle(
  `${textClasses.classNames.base} [data-eds-icon], p [data-eds-icon]`,
  {
    verticalAlign: "middle",
  }
);
