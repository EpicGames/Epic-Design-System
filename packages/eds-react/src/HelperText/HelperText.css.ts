import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";

export const container = style({
  display: "flex", // So that wrapped text doesn't go below the icon.
  cursor: "default",
});

export const disabled = style({
  color: themeVars.color.foreground.disabled.default,
});

export const label = style({
  alignSelf: "center",
});

export const errorIcon = recipe({
  base: {
    color: themeVars.color.foreground.critical,
    flexShrink: 0, // Prevent icon from shrinking when a long error text is used
    marginInlineEnd: themeVars.size.dimension["4"],
  },
  variants: {
    size: {
      md: {
        width: themeVars.input.icon.error.md,
        height: themeVars.input.icon.error.md,
      },
      sm: {
        width: themeVars.input.icon.error.sm,
        height: themeVars.input.icon.error.sm,
      },
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof errorIcon>>;
