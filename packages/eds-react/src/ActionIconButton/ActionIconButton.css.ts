import { recipe } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";
import { baseButtonClasses } from "../base/Button/1-Button.css";

const { size } = baseButtonClasses.classNames.variants;

export const root = recipe({
  base: {
    selectors: {
      "&&:hover": { background: "unset" },

      [`${size.xl}&`]: {
        height: themeVars.action.area["2xl"],
        width: themeVars.action.area["2xl"],
      },
      [`${size.xl}&::before`]: {
        borderRadius: themeVars.action.radius.focus["2xl"],
      },

      [`${size.lg}&`]: {
        height: themeVars.action.area.xl,
        width: themeVars.action.area.xl,
      },
      [`${size.lg}&::before`]: {
        borderRadius: themeVars.action.radius.focus.xl,
      },

      [`${size.md}&`]: {
        height: themeVars.action.area.lg,
        width: themeVars.action.area.lg,
      },
      [`${size.md}&::before`]: {
        borderRadius: themeVars.action.radius.focus.lg,
      },

      [`${size.sm}&`]: {
        height: themeVars.action.area.md,
        width: themeVars.action.area.md,
      },
      [`${size.sm}&::before`]: {
        borderRadius: themeVars.action.radius.focus.md,
      },
    },
  },
  variants: {
    iconColor: {
      primary: {
        selectors: {
          "&:hover:not(:active)": {
            color: themeVars.color.foreground.secondary,
          },
        },
      },
      secondary: {
        selectors: {
          "&:hover:not(:active)": {
            color: themeVars.color.foreground.primary,
          },
        },
      },
    },
  },
});
