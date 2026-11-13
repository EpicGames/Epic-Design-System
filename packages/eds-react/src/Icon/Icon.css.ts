import { recipe } from "@vanilla-extract/recipes";
import { createVar } from "@vanilla-extract/css";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import tokens from "@epicgames/eds-tokens";
import { themeVars } from "../theme";
import { textVariants as textVariantsClasses } from "../Text/variant-styles";
import { linkClasses, linkFontSizes, linkIconSlot } from "../Link/Link.css";

export const iconSizeVar = createVar();

export const iconClasses = recipe({
  base: {
    fill: "currentcolor",
    flexShrink: 0,
    width: iconSizeVar,
    height: iconSizeVar,

    vars: {
      // Default size. Var value is overridden in inline styles.
      [iconSizeVar]: themeVars.size.dimension[24],
    },

    selectors: {
      [`${linkClasses.classNames.variants.size.md} &.${linkIconSlot}`]: {
        translate: `0 calc((${linkFontSizes.md} * ${
          parseFloat(tokens.size.lineHeight[165].slice(0, -1)) / 100
        } / 2 - ${linkFontSizes.md}) / 2)`,
      },
      [`${linkClasses.classNames.variants.size.sm} &.${linkIconSlot}`]: {
        translate: `0 calc((${linkFontSizes.sm} * ${
          parseFloat(tokens.size.lineHeight[165].slice(0, -1)) / 100
        } / 2 - ${linkFontSizes.sm}) / 2)`,
      },
      [`${linkClasses({
        size: "lg",
      }).replaceAll(
        " ",
        ""
      )} &:where(.${linkIconSlot}), :where(${textVariantsClasses.headingXL},
      ${textVariantsClasses.heading2XL},
      ${textVariantsClasses.heading3XL},
      ${textVariantsClasses.heading4XL},
      ${textVariantsClasses.paragraphLG},
      ${textVariantsClasses.uiLG},
      ${textVariantsClasses.listLG}) ${linkClasses.classNames.base} &:where(.${linkIconSlot})`]:
        {
          marginInline: themeVars.size.dimension[4],
          verticalAlign: "middle",
          translate: `0 calc((${linkFontSizes.lg} * ${
            parseFloat(tokens.size.lineHeight[165].slice(0, -1)) / 100
          } / 2 - ${linkFontSizes.lg}) / 2)`,
        },
      [`${linkClasses.classNames.base} &.${linkIconSlot}`]: {
        marginInlineStart: themeVars.size.dimension[4],
        verticalAlign: "middle",
      },
      [`:where(${textVariantsClasses.headingSM},
        ${textVariantsClasses.paragraphMD},
        ${textVariantsClasses.paragraphSM},
        ${textVariantsClasses.uiMD},
        ${textVariantsClasses.uiSM},
        ${textVariantsClasses.listMD},
        ${textVariantsClasses.listSM},
        ${textVariantsClasses["code-block"]}) ${linkClasses.classNames.base} &:where(.${linkIconSlot})`]:
        {
          width: 16,
          height: 16,
        },
    },
  },
  variants: {
    color: {
      // Should support the same colors as Text
      primary: { color: themeVars.color.foreground.primary },
      secondary: { color: themeVars.color.foreground.secondary },
      success: { color: themeVars.color.foreground.success },
      warning: { color: themeVars.color.foreground.warning },
      critical: { color: themeVars.color.foreground.critical },
      select: { color: themeVars.color.foreground.accent },
      onAccent: { color: themeVars.color.foreground.inverse },
    },
  },
});

export type Color = NonNullable<RecipeVariants<typeof iconClasses>>["color"];
