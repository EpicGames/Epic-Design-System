import type { RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";
import { resetStyles } from "../internal/0-baseStyles.css";
import { root } from "../base/Accordion/1-Accordion.css";

export const header = style([resetStyles]);

export const headerText = style({
  textAlign: "start",
});

export const headerButton = style([
  resetStyles,
  {
    cursor: "pointer",
    flexWrap: "nowrap",
    position: "relative", // for focus indicator
    transitionProperty: "background-color",
    transitionDuration: themeVars.animation.hover.lg,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
    selectors: {
      [`${root.classNames.variants.disabled.false} &:focus-visible::before`]: {
        content: "''",
        position: "absolute",
        borderColor: themeVars.color.border.focus.default,
        borderStyle: "solid",
        borderWidth: themeVars.size.borderWidth.focus,
        inset: 0,
      },
      [`${root.classNames.variants.variant.solid} &:focus-visible::before`]: {
        borderRadius: themeVars.feedback.radius.focus,
        inset: calc.negate(themeVars.size.dimension[4]),
      },
      [`${root.classNames.variants.variant.solid}.${root.classNames.variants.size.lg} &`]:
        {
          borderStartEndRadius: themeVars.feedback.radius.object.lg,
          borderStartStartRadius: themeVars.feedback.radius.object.lg,
        },
      [`${root.classNames.variants.variant.solid}.${root.classNames.variants.size.md} &`]:
        {
          borderStartEndRadius: themeVars.feedback.radius.object.md,
          borderStartStartRadius: themeVars.feedback.radius.object.md,
        },
      [`${root.classNames.variants.variant.solid}.${root.classNames.variants.size.sm} &`]:
        {
          borderStartEndRadius: themeVars.feedback.radius.object.sm,
          borderStartStartRadius: themeVars.feedback.radius.object.sm,
        },
      [`${root.classNames.variants.variant.solid}.${root.classNames.variants.size.lg}[data-expanded="false"] &`]:
        {
          borderRadius: themeVars.feedback.radius.object.lg,
        },
      [`${root.classNames.variants.variant.solid}.${root.classNames.variants.size.md}[data-expanded="false"] &`]:
        {
          borderRadius: themeVars.feedback.radius.object.md,
        },
      [`${root.classNames.variants.variant.solid}.${root.classNames.variants.size.sm}[data-expanded="false"] &`]:
        {
          borderRadius: themeVars.feedback.radius.object.sm,
        },
      [`${root.classNames.variants.disabled.true} &`]: {
        cursor: "not-allowed",
      },
      [`${root.classNames.variants.disabled.false} &:hover`]: {
        backgroundColor: themeVars.color.background.fill.transparent.hover,
      },
      [`${root.classNames.variants.size.lg} &`]: {
        minHeight: themeVars.feedback.area.lg,
        padding: themeVars.feedback.padding.lg,
      },
      [`${root.classNames.variants.size.md} &`]: {
        minHeight: themeVars.feedback.area.md,
        padding: themeVars.feedback.padding.md,
      },
      [`${root.classNames.variants.size.sm} &`]: {
        minHeight: themeVars.feedback.area.sm,
        padding: themeVars.feedback.padding.sm,
      },
    },
  },
]);

export type Variants = NonNullable<RecipeVariants<typeof root>>;
