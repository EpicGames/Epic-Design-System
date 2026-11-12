import { recipe } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const modalHeader = recipe({
  base: {
    backgroundColor: themeVars.color.background.elevated.medium,
    WebkitBackdropFilter: themeVars.effect.material.blur[75], // Needed for safari
    backdropFilter: themeVars.effect.material.blur[75],
    borderStartStartRadius: themeVars.feedback.modal.radius, // The blur effect is overriding the parent border radius
    borderStartEndRadius: themeVars.feedback.modal.radius,
    minHeight: calc(themeVars.feedback.area.lg)
      .subtract(calc(themeVars.feedback.padding.lg).multiply(2))
      .toString(),
    padding: themeVars.feedback.padding.lg,
    gap: themeVars.feedback.padding.lg,
  },
  variants: {
    scrollPosition: {
      top: {},
      middle: {
        boxShadow: themeVars.shadow.bottom.md,
      },
      bottom: { boxShadow: themeVars.shadow.bottom.md },
      none: {},
    },
  },
});

export const modalTitle = style({
  flex: 1,
  display: "flex",
  minWidth: 0,
  overflow: "hidden",
});
