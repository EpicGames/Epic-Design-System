import type { RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { root } from "../base/Accordion/1-Accordion.css";

export const header = style({
  flexWrap: "nowrap",
  boxSizing: "border-box",
  selectors: {
    [`${root.classNames.variants.variant.solid} ${root.classNames.variants.size.lg} &`]:
      {
        borderStartEndRadius: themeVars.feedback.radius.object.lg,
        borderStartStartRadius: themeVars.feedback.radius.object.lg,
      },
    [`${root.classNames.variants.variant.solid} ${root.classNames.variants.size.md} &`]:
      {
        borderStartEndRadius: themeVars.feedback.radius.object.md,
        borderStartStartRadius: themeVars.feedback.radius.object.md,
      },
    [`${root.classNames.variants.variant.solid} ${root.classNames.variants.size.sm} &`]:
      {
        borderStartEndRadius: themeVars.feedback.radius.object.sm,
        borderStartStartRadius: themeVars.feedback.radius.object.sm,
      },
    [`${root.classNames.variants.variant.solid} ${root.classNames.variants.size.lg}[data-expanded="false"] &`]:
      {
        borderRadius: themeVars.feedback.radius.object.lg,
      },
    [`${root.classNames.variants.variant.solid} ${root.classNames.variants.size.md}[data-expanded="false"] &`]:
      {
        borderRadius: themeVars.feedback.radius.object.md,
      },
    [`${root.classNames.variants.variant.solid} ${root.classNames.variants.size.sm}[data-expanded="false"] &`]:
      {
        borderRadius: themeVars.feedback.radius.object.sm,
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
});

export const headerIcon = style({
  marginBlock: themeVars.size.dimension[3],
});

export const headerTextContainer = style({
  flex: 1,
});

export const headerButton = style({
  selectors: {
    "&[disabled]": { opacity: 1 },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof root>>;
