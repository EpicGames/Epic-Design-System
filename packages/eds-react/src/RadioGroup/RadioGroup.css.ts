import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";

export const radioGroup = recipe({
  base: {
    "@media": {
      "(pointer: coarse)": {
        gap: themeVars.size.dimension[32],
      },
    },
  },
  variants: {
    size: {
      lg: {},
      md: {},
      sm: {},
    },
  },
});

export type SizeVariant = NonNullable<
  RecipeVariants<typeof radioGroup>
>["size"];
