import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";
import { baseStyles, resetStyles } from "../internal/0-baseStyles.css";
import { uiMD } from "../Text/variant-styles/ui.css";

export const searchInput = recipe({
  base: [
    baseStyles,
    {
      width: "100%",
      position: "relative", // For <input> absolute positioning
      display: "flex",
      alignItems: "center",
    },
  ],
  variants: {
    size: {
      lg: {
        height: themeVars.input.area.standard.lg,
        paddingInlineStart: themeVars.input.paddingStartEnd.standard.lg,
        paddingInlineEnd: themeVars.input.paddingStartEnd.standard.lg,
      },
      md: {
        height: themeVars.input.area.standard.md,
        paddingInlineStart: themeVars.input.paddingStartEnd.standard.md,
        paddingInlineEnd: themeVars.input.paddingStartEnd.standard.md,
      },
      sm: {
        height: themeVars.input.area.standard.sm,
        paddingInlineStart: themeVars.input.paddingStartEnd.standard.sm,
        paddingInlineEnd: themeVars.input.paddingStartEnd.standard.sm,
      },
    },
    variant: {
      highEmphasis: {},
      lowEmphasis: {},
    },
  },
});

export const input = style([
  resetStyles,
  uiMD,
  {
    position: "absolute",
    width: "100%",
    height: "100%",
    inset: 0,
    borderStyle: "solid",
    borderWidth: themeVars.size.borderWidth.ui.sm,
    borderRadius: themeVars.size.borderRadius.full,
    background: themeVars.color.background.fill.input,
    color: themeVars.color.foreground.primary,
    transitionProperty: "border-color",
    transitionDuration: themeVars.animation.hover.sm,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,

    selectors: {
      "&:not(:disabled)": {
        textOverflow: "ellipsis",
      },
      [`${searchInput.classNames.variants.variant.highEmphasis} &`]: {
        borderColor: themeVars.color.border.strong.default,
      },
      [`${searchInput.classNames.variants.variant.lowEmphasis} &`]: {
        borderColor: themeVars.color.border.subdued,
      },
      "&:focus-visible": {
        outlineWidth: themeVars.size.borderWidth.focus,
        outlineColor: themeVars.color.border.focus.default,
        outlineOffset: themeVars.size.borderWidth.focus,
        outlineStyle: "solid",
        borderColor: themeVars.color.border.strong.default,
      },
      [`${searchInput.classNames.variants.variant.highEmphasis} &:hover:not(:focus-visible):not(:disabled)`]:
        {
          borderColor: themeVars.color.border.strong.hover,
        },
      [`${searchInput.classNames.variants.variant.lowEmphasis} &:hover:not(:focus-visible):not(:disabled)`]:
        {
          borderColor: themeVars.color.border.strong.default,
        },
      "&::placeholder": {
        color: themeVars.color.foreground.secondary,
      },
      "&::-webkit-search-cancel-button": {
        WebkitAppearance: "none",
      },
      "&:disabled": {
        cursor: "not-allowed",
        opacity: themeVars.opacity.disabled,
      },
      "&:disabled, &:disabled::placeholder": {
        color: themeVars.color.foreground.disabled.default,
      },

      [`${searchInput.classNames.variants.size.lg} &`]: {
        paddingInlineStart: calc(themeVars.input.paddingStartEnd.standard.lg)
          .add(themeVars.input.gap.horizontal.standard.lg)
          .add(themeVars.input.icon["2xl"])
          .toString(),
        paddingInlineEnd: calc(themeVars.input.paddingStartEnd.standard.lg)
          .add(themeVars.action.area["md"])
          .add(themeVars.input.gap.horizontal.standard.lg)
          .toString(),
      },
      [`${searchInput.classNames.variants.size.md} &`]: {
        paddingInlineStart: calc(themeVars.input.paddingStartEnd.standard.md)
          .add(themeVars.input.gap.horizontal.standard.md)
          .add(themeVars.input.icon.md)
          .toString(),
        paddingInlineEnd: calc(themeVars.input.paddingStartEnd.standard.md)
          .add(themeVars.action.area["md"])
          .add(themeVars.input.gap.horizontal.standard.md)
          .toString(),
      },
      [`${searchInput.classNames.variants.size.sm} &`]: {
        paddingInlineStart: calc(themeVars.input.paddingStartEnd.standard.sm)
          .add(themeVars.input.gap.horizontal.standard.sm)
          .add(themeVars.input.icon.sm)
          .toString(),
        paddingInlineEnd: calc(themeVars.input.paddingStartEnd.standard.md)
          .add(themeVars.action.area["md"])
          .add(themeVars.input.gap.horizontal.standard.sm)
          .toString(),
      },
    },
  },
]);

export const searchIcon = style({
  color: themeVars.color.foreground.secondary,
  zIndex: 1,
  pointerEvents: "none",

  selectors: {
    [`${input}:disabled + &`]: {
      color: themeVars.color.foreground.disabled.default,
      opacity: themeVars.opacity.disabled,
    },
    [`${searchInput.classNames.variants.size.lg} &`]: {
      width: themeVars.input.icon["2xl"],
      height: themeVars.input.icon["2xl"],
    },
    [`${searchInput.classNames.variants.size.md} &`]: {
      width: themeVars.input.icon.md,
      height: themeVars.input.icon.md,
    },
    [`${searchInput.classNames.variants.size.sm} &`]: {
      width: themeVars.input.icon.sm,
      height: themeVars.input.icon.sm,
    },
  },
});

export const clearButton = style({
  position: "absolute",
  selectors: {
    [`${searchInput.classNames.variants.size.lg} &`]: {
      insetInlineEnd: themeVars.input.paddingStartEnd.standard.lg,
    },
    [`${searchInput.classNames.variants.size.md} &`]: {
      insetInlineEnd: themeVars.input.paddingStartEnd.standard.md,
    },
    [`${searchInput.classNames.variants.size.sm} &`]: {
      insetInlineEnd: themeVars.input.paddingStartEnd.standard.sm,
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof searchInput>>;
