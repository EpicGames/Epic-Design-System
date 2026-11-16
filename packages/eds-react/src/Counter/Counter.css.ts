import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { baseStyles } from "../internal/0-baseStyles.css";
import { uiXSBold, uiSMBold, uiMDBold } from "../Text/variant-styles/ui.css";

export const rootContainer = style({
  position: "relative",
  width: "fit-content",
});

export const counterClasses = recipe({
  base: [
    baseStyles,
    {
      borderRadius: themeVars.size.borderRadius.full,
      display: "flex",
      flexShrink: 0,
      justifyContent: "center",
      alignItems: "center",
      pointerEvents: "none",
      userSelect: "none",
      selectors: {
        [`${rootContainer} &`]: {
          position: "absolute",
        },
      },
    },
  ],
  variants: {
    variant: {
      primary: {
        color: themeVars.color.foreground.onAccent.primary,
        background: themeVars.color.background.fill.accent.primary.default,
      },
      secondary: {
        color: themeVars.color.foreground.primary,
        background: themeVars.color.background.fill.subtle.default,
        WebkitBackdropFilter: themeVars.effect.material.blur[75], // needed for safari
        backdropFilter: themeVars.effect.material.blur[75],
      },
      critical: {
        color: themeVars.color.foreground.onCritical.primary,
        background: themeVars.color.background.fill.critical.primary.default,
      },
      warning: {
        color: themeVars.color.foreground.onWarning.primary,
        background: themeVars.color.background.fill.warning.primary,
      },
      contrast: {
        color: themeVars.color.foreground.inverse,
        background: themeVars.color.background.fill.strong.default,
      },
    },
    size: {
      lg: [
        uiMDBold,
        {
          height: themeVars.status.area.lg,
          minWidth: themeVars.status.area.lg,
          padding: `0 ${themeVars.status.padding.circle.lg}`,
        },
      ],
      md: [
        uiSMBold,
        {
          height: themeVars.status.area.md,
          minWidth: themeVars.status.area.md,
          padding: `0 ${themeVars.size.dimension[4]}`,
        },
      ],
      sm: [
        uiXSBold,
        {
          height: themeVars.status.area.sm,
          minWidth: themeVars.status.area.sm,
          padding: `0 ${themeVars.size.dimension[4]}`,
        },
      ],
    },
    shadow: {
      true: {
        boxShadow: themeVars.shadow.bottom.sm,
      },
    },
    dot: {
      true: {
        height: themeVars.size.dimension[8],
        width: themeVars.size.dimension[8],
        minWidth: "auto",
        padding: 0,
        alignSelf: "center",
      },
      false: {
        width: "fit-content",
      },
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof counterClasses>>;
