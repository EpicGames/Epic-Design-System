import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";

export const root = recipe({
  base: {
    display: "inline-flex",
  },
  variants: {
    disabled: {
      true: {
        opacity: 0.5,
      },
      false: {},
    },
    size: {
      sm: {},
      md: {},
      lg: {},
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof root>>;
