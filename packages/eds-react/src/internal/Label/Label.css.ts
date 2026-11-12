import { style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { themeVars } from "../../theme";

export const label = style({
  color: themeVars.color.foreground.secondary,
  selectors: {
    '[data-disabled="true"] &': {
      color: themeVars.color.foreground.disabled.default,
    },
  },
});

export const asterisk = recipe({
  base: {
    selectors: {
      '[data-disabled="true"] &': {
        color: themeVars.color.foreground.disabled.default,
      },
    },
  },
  variants: {
    color: {
      warning: {
        color: themeVars.color.foreground.warning,
      },
      secondary: {},
    },
  },
});

export type AsteriskVariants = NonNullable<RecipeVariants<typeof asterisk>>;
