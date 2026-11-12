import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";
import { resetStyles } from "../internal/0-baseStyles.css";

export const xButtonClass = style({});

export const root = recipe({
  base: [
    resetStyles,
    {
      display: "flex",
      alignItems: "center",
      textRendering: "geometricPrecision",
      maxWidth: "fit-content",
      position: "relative", // For focus highlight absolute positioning
      borderWidth: themeVars.size.borderWidth.ui.sm,
      borderStyle: "solid",
      cursor: "pointer",
      color: themeVars.color.foreground.primary,
      backgroundColor: themeVars.color.background.fill.faint,
      borderColor: themeVars.color.border.subtle,
      transitionProperty: "background-color, border-color, color",
      transitionDuration: themeVars.animation.hover.sm,
      transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
      selectors: {
        "&[disabled]": {
          backgroundColor: themeVars.color.background.fill.disabled.primary,
          color: themeVars.color.foreground.disabled.default,
          cursor: "not-allowed",
          opacity: themeVars.opacity.disabled,
        },
        "&[aria-pressed=true]": {
          backgroundColor: themeVars.color.background.fill.strong.default,
          borderColor: themeVars.color.background.fill.strong.default,
          color: themeVars.color.foreground.inverse,
        },
        "&[aria-pressed=true][disabled]": {
          backgroundColor: themeVars.color.background.fill.disabled.primary,
          borderColor: themeVars.color.background.fill.disabled.tertiary,
          color: themeVars.color.foreground.disabled.default,
        },
        "&:hover:not([disabled]):not(:active)": {
          backgroundColor: themeVars.color.background.fill.faint,
          borderColor: themeVars.color.border.strong.default,
        },
        "&:active:not([disabled])": {
          backgroundColor: themeVars.color.background.fill.faint,
        },
        "&:focus-visible::before, &.eds-focused::before": {
          content: "''",
          position: "absolute",
          inset: calc.negate(
            calc.add(
              calc.divide(themeVars.size.borderWidth[2], 2),
              themeVars.size.dimension[4]
            )
          ),
          borderStyle: "solid",
          borderColor: themeVars.color.border.focus.default,
          borderRadius: themeVars.size.borderRadius.full,
          borderWidth: themeVars.size.borderWidth[2],
        },
        "&[aria-pressed=true]:hover:not([disabled]):not(:active)": {
          backgroundColor: themeVars.color.background.fill.strong.hover,
          borderColor: themeVars.color.background.fill.strong.hover,
        },
        "&[aria-pressed=true]:active:not([disabled])": {
          backgroundColor: themeVars.color.background.fill.strong.press,
        },
        [`&:not([disabled]):hover:has(${xButtonClass}:hover)`]: {
          backgroundColor: themeVars.color.background.fill.faint,
          borderColor: themeVars.color.border.subtle,
        },
        [`&:not([disabled])[aria-pressed=true]:hover:has(${xButtonClass}:hover)`]:
          {
            backgroundColor: themeVars.color.background.fill.strong.default,
            borderColor: themeVars.color.background.fill.strong.default,
            color: themeVars.color.foreground.inverse,
          },
      },
    },
  ],
  variants: {
    size: {
      lg: {
        gap: themeVars.selection.gap.external.xl,
        height: themeVars.selection.area.external.xl,
        selectors: {
          "&&": {
            paddingInline: themeVars.selection.padding.round.xl,
          },
        },
      },
      md: {
        gap: themeVars.selection.gap.external.lg,
        height: themeVars.selection.area.external.lg,
        selectors: {
          "&&": {
            paddingInline: themeVars.selection.padding.round.lg,
          },
        },
      },
      sm: {
        gap: themeVars.selection.gap.external.md,
        height: themeVars.size.dimension[24],
        selectors: {
          "&&": {
            paddingInline: themeVars.selection.padding.round.md,
          },
        },
      },
    },
    removable: {
      false: {},
      true: {},
    },
    shape: {
      round: {
        borderRadius: themeVars.size.borderRadius.full,
      },
      rectangular: {},
    },
  },
  compoundVariants: [
    {
      variants: {
        shape: "rectangular",
        size: "lg",
      },
      style: {
        borderRadius: themeVars.selection.radius.object.xl,
        selectors: {
          "&&": {
            paddingInline: themeVars.selection.padding.rectangle.xl,
          },
          "&:focus-visible::before, &.eds-focused::before": {
            borderRadius: themeVars.selection.radius.focus.xl,
          },
        },
      },
    },
    {
      variants: {
        shape: "rectangular",
        size: "md",
      },
      style: {
        borderRadius: themeVars.selection.radius.object.lg,
        selectors: {
          "&&": {
            paddingInline: themeVars.selection.padding.rectangle.lg,
          },
          "&:focus-visible::before, &.eds-focused::before": {
            borderRadius: themeVars.selection.radius.focus.lg,
          },
        },
      },
    },
    {
      variants: {
        shape: "rectangular",
        size: "sm",
      },
      style: {
        borderRadius: themeVars.selection.radius.object.md,
        selectors: {
          "&&": {
            paddingInline: themeVars.selection.padding.rectangle.md,
          },
          "&:focus-visible::before, &.eds-focused::before": {
            borderRadius: themeVars.selection.radius.focus.md,
          },
        },
      },
    },
    {
      variants: {
        size: "lg",
        removable: true,
      },
      style: {
        selectors: {
          "&&": {
            paddingInlineEnd: themeVars.size.dimension[8],
          },
        },
      },
    },
    {
      variants: {
        size: "md",
        removable: true,
      },
      style: {
        selectors: {
          "&&": {
            paddingInlineEnd: themeVars.size.dimension[4],
          },
        },
      },
    },
    {
      variants: {
        size: "sm",
        removable: true,
      },
      style: {
        selectors: {
          "&&": {
            paddingInlineEnd: themeVars.size.dimension[4],
          },
        },
      },
    },
  ],
  defaultVariants: {
    size: "md",
  },
});

export const label = style({
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  overflow: "hidden",
  // The label sets its own color when pressed, overriding the root's — so it
  // needs its own declaration or it snaps while the root eases.
  transitionProperty: "color",
  transitionDuration: themeVars.animation.hover.sm,
  transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
  selectors: {
    [`${root.classNames.base}[aria-pressed=true] &`]: {
      color: themeVars.color.foreground.inverse,
    },
    [`${root.classNames.base}[disabled] &`]: {
      color: themeVars.color.foreground.disabled.default,
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof root>>;
