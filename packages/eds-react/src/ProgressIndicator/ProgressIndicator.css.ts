import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const root = recipe({
  base: {
    display: "flex",
    gap: themeVars.size.dimension[8],
  },
  variants: {
    variant: {
      linear: { flexDirection: "column" },
      circular: { flexDirection: "row-reverse", justifyContent: "start" },
    },
  },
});

export const label = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  minHeight: themeVars.control.label.minHeight,
});

export const valueLabel = recipe({
  variants: {
    error: {
      true: {
        color: themeVars.color.foreground.critical,
      },
      false: {},
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof root>>;
