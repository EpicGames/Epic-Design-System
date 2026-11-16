import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";

export const iconButtonClasses = recipe({
  base: {
    flexShrink: 0,
  },
  variants: {
    iconColor: {
      primary: {
        color: themeVars.color.foreground.primary,
      },
      secondary: {
        color: themeVars.color.foreground.secondary,
      },
    },
    round: {
      true: {
        selectors: {
          [`&::before`]: {
            borderRadius: themeVars.size.borderRadius.full,
          },
          "&&": {
            borderRadius: themeVars.size.borderRadius.full,
          },
        },
      },
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof iconButtonClasses>>;
