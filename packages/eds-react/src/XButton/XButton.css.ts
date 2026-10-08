import { type RecipeVariants, recipe } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";
import { resetStyles } from "../internal/0-baseStyles.css";

export const root = recipe({
  base: [
    resetStyles,
    {
      backgroundColor: themeVars.color.background.fill.transparent.default,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      borderColor: "transparent",
      borderRadius: themeVars.size.borderRadius.full,
      flexShrink: 0,
      transitionProperty: "background-color, color",
      transitionDuration: themeVars.animation.hover.sm,
      transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
      selectors: {
        "&:focus-visible": {
          overflow: "visible", // Safari hides the outline if it overflows
          outlineOffset: calc.subtract(
            calc.divide(themeVars.size.dimension[4], 2),
            themeVars.size.borderWidth.focus
          ),
          outlineStyle: "solid",
          outlineWidth: themeVars.size.borderWidth.focus,
        },
        '&[data-disabled="true"]': {
          cursor: "not-allowed",
        },
      },
    },
  ],
  compoundVariants: [
    {
      variants: {
        variant: "solid",
        inverse: false,
      },
      style: {
        selectors: {
          '&:hover:not(:active):not([data-disabled="true"])': {
            backgroundColor: themeVars.color.background.fill.subtle.hover,
            color: themeVars.color.foreground.primary,
          },
          '&[data-disabled="true"]': {
            backgroundColor: themeVars.color.background.fill.disabled.primary,
          },
        },
      },
    },
    {
      variants: {
        variant: "solid",
        inverse: true,
      },
      style: {
        backgroundColor: themeVars.color.background.fill.subtleInverse.default,
        selectors: {
          '&:hover:not(:active):not([data-disabled="true"])': {
            backgroundColor:
              themeVars.color.background.fill.subtleInverse.hover,
            color: themeVars.color.foreground.inverse,
          },
        },
      },
    },
    {
      variants: {
        variant: "ghost",
        inverse: false,
      },
      style: {
        selectors: {
          '&:hover:not(:active):not([data-disabled="true"])': {
            backgroundColor: themeVars.color.background.fill.transparent.hover,
            color: themeVars.color.foreground.primary,
          },
          "&:active": {
            color: themeVars.color.foreground.secondary,
          },
        },
      },
    },
    {
      variants: {
        variant: "ghost",
        inverse: true,
      },
      style: {
        selectors: {
          '&:hover:not(:active):not([data-disabled="true"])': {
            backgroundColor:
              themeVars.color.background.fill.subtleInverse.default,
            color: themeVars.color.foreground.inverse,
          },
          "&:active": {
            color: themeVars.color.foreground.inverseSecondary,
          },
        },
      },
    },
  ],
  variants: {
    variant: {
      ghost: {
        selectors: {
          '&[data-disabled="true"]': {
            backgroundColor: themeVars.color.background.fill.disabled.tertiary,
          },
        },
      },
      solid: {
        backgroundColor: themeVars.color.background.fill.subtle.default,
        color: themeVars.color.foreground.secondary,
      },
    },
    inverse: {
      false: {
        color: themeVars.color.foreground.secondary,
        selectors: {
          "&:focus-visible": {
            outlineColor: themeVars.color.border.focus.default,
          },
        },
      },
      true: {
        color: themeVars.color.foreground.inverseSecondary,
        selectors: {
          "&:focus-visible": {
            outlineColor: themeVars.color.border.focus.inverse,
          },
        },
      },
    },
    size: {
      xl: {
        width: themeVars.action.area["3xl"],
        height: themeVars.action.area["3xl"],
      },
      lg: {
        width: themeVars.action.area["2xl"],
        height: themeVars.action.area["2xl"],
      },
      md: {
        width: themeVars.action.area["xl"],
        height: themeVars.action.area["xl"],
      },
      sm: {
        width: themeVars.action.area["lg"],
        height: themeVars.action.area["lg"],
        position: "relative", // For target area absolute positioning
        selectors: {
          "&::after": {
            content: "",
            position: "absolute",
            inset: `${calc.negate(themeVars.size.dimension[2])} ${calc.negate(
              themeVars.size.dimension[2]
            )}`,
          },
        },
      },
      xs: {
        width: themeVars.action.area["md"],
        height: themeVars.action.area["md"],
        position: "relative", // For target area absolute positioning
        selectors: {
          "&::after": {
            content: "",
            position: "absolute",
            inset: `${calc.negate(themeVars.size.dimension[4])} ${calc.negate(
              themeVars.size.dimension[4]
            )}`,
          },
        },
      },
      xxs: {
        width: themeVars.action.area["sm"],
        height: themeVars.action.area["sm"],
        position: "relative", // For target area absolute positioning
        selectors: {
          "&::after": {
            content: "",
            position: "absolute",
            inset: `${calc.negate(themeVars.size.dimension[6])} ${calc.negate(
              themeVars.size.dimension[6]
            )}`,
          },
        },
      },
    },
    // Used in components which are wrapping XButton and have opacity in their own disabled style already (like Tag).
    noDisabledOpacity: {
      true: {},
      false: {
        selectors: {
          '&[data-disabled="true"]': {
            opacity: themeVars.opacity.disabled,
          },
        },
      },
    },
  },
});

export const icon = style({
  selectors: {
    [`${root.classNames.variants.size.xl} &`]: {
      width: themeVars.action.xIcon["3xl"],
      height: themeVars.action.xIcon["3xl"],
    },
    [`${root.classNames.variants.size.lg} &`]: {
      width: themeVars.action.xIcon["2xl"],
      height: themeVars.action.xIcon["2xl"],
    },
    [`${root.classNames.variants.size.md} &`]: {
      width: themeVars.action.xIcon["xl"],
      height: themeVars.action.xIcon["xl"],
    },
    [`${root.classNames.variants.size.sm} &`]: {
      width: themeVars.action.xIcon.lg,
      height: themeVars.action.xIcon.lg,
    },
    [`${root.classNames.variants.size.xs} &`]: {
      width: themeVars.action.xIcon.md,
      height: themeVars.action.xIcon.md,
    },
    [`${root.classNames.variants.size.xxs} &`]: {
      width: themeVars.action.xIcon.sm,
      height: themeVars.action.xIcon.sm,
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof root>>;
