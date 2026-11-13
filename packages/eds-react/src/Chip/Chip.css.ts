import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { resetStyles } from "../internal/0-baseStyles.css";

export const root = recipe({
  base: [
    resetStyles,
    {
      display: "flex",
      alignItems: "center",
      flexShrink: 0,
      maxWidth: "fit-content",
      width: "fit-content",
      borderRadius: themeVars.size.borderRadius.full,
      paddingInlineEnd: themeVars.size.dimension[4],
    },
  ],
  variants: {
    disabled: {
      true: {
        opacity: themeVars.opacity.disabled,
      },
      false: {},
    },
    emphasis: {
      high: {
        color: themeVars.color.foreground.inverse,
        backgroundColor: themeVars.color.background.fill.strong.default,
      },
      low: {
        color: themeVars.color.foreground.primary,
        backgroundColor: themeVars.color.background.fill.subtle.default,
      },
    },
    size: {
      lg: {
        height: themeVars.selection.area.external.lg,
        paddingInlineStart: themeVars.selection.paddingStart.round.lg,
        gap: themeVars.selection.gap.external.lg,
      },
      md: {
        height: themeVars.size.dimension[24],
        paddingInlineStart: themeVars.selection.paddingStart.round.md,
        gap: themeVars.selection.gap.external.md,
      },
      sm: {
        height: themeVars.size.dimension[20],
        paddingInlineStart: themeVars.selection.paddingStart.round.sm,
        gap: themeVars.selection.gap.external.sm,
      },
    },
  },
  compoundVariants: [
    {
      variants: {
        disabled: true,
        emphasis: "high",
      },
      style: {
        color: themeVars.color.foreground.disabled.inverse,
        backgroundColor: themeVars.color.background.fill.disabled.secondary,
      },
    },
    {
      variants: {
        disabled: true,
        emphasis: "low",
      },
      style: {
        color: themeVars.color.foreground.disabled.default,
        backgroundColor: themeVars.color.background.fill.disabled.primary,
      },
    },
  ],
});

export const iconAndLabel = style({
  overflow: "hidden",
});

export const label = style({
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  overflow: "hidden",
  userSelect: "none",
  selectors: {
    [`${root.classNames.variants.disabled.true}.${root.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.disabled.inverse,
      },
    [`${root.classNames.variants.disabled.true}.${root.classNames.variants.emphasis.low} &`]:
      {
        color: themeVars.color.foreground.disabled.default,
      },
    [`${root.classNames.variants.emphasis.high} &`]: {
      color: themeVars.color.foreground.inverse,
    },
    [`${root.classNames.variants.emphasis.low} &`]: {
      color: themeVars.color.foreground.primary,
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof root>>;
