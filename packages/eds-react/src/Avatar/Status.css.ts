import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";

export const statusClasses = recipe({
  base: {
    display: "inline-flex",
    isolation: "isolate",
    gridArea: "stack",
    boxSizing: "border-box",
  },
  variants: {
    size: {
      "2xl": {
        width: themeVars.identity.indicator["2xl"],
        height: themeVars.identity.indicator["2xl"],
      },
      xl: {
        width: themeVars.identity.indicator.xl,
        height: themeVars.identity.indicator.xl,
      },
      lg: {
        width: themeVars.identity.indicator.lg,
        height: themeVars.identity.indicator.lg,
      },
      md: {
        width: themeVars.identity.indicator.md,
        height: themeVars.identity.indicator.md,
      },
      sm: {
        width: themeVars.identity.indicator.sm,
        height: themeVars.identity.indicator.sm,
      },
    },
    status: {
      online: {},
      offline: {},
      dnd: {},
      away: {},
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof statusClasses>>;
export type StatusVariantStatus = NonNullable<Variants["status"]>;
