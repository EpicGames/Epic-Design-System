import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../../theme";

const animationDuration = themeVars.animation.duration[150];
const animationEasing = themeVars.animation.easing.easeInOutQuad;

export const root = recipe({
  base: {},
  variants: {
    size: {
      lg: [],
      md: [],
      sm: [],
    },
    variant: {
      ghost: {
        borderBlockEnd: `${themeVars.size.borderWidth.ui.sm} solid ${themeVars.color.border.subdued}`,
      },
      solid: {
        backgroundColor: themeVars.color.background.fill.faint,
        borderColor: themeVars.color.border.faint,
        borderStyle: "solid",
        borderWidth: themeVars.size.borderWidth.ui.sm,
      },
    },
    disabled: {
      true: {
        opacity: themeVars.opacity.disabled,
        backgroundColor: themeVars.color.background.fill.disabled.tertiary,
      },
      false: {},
    },
  },
  compoundVariants: [
    {
      variants: { size: "lg", variant: "solid" },
      style: {
        borderRadius: themeVars.feedback.radius.object.lg,
      },
    },
    {
      variants: { size: "md", variant: "solid" },
      style: {
        borderRadius: themeVars.feedback.radius.object.md,
      },
    },
    {
      variants: { size: "sm", variant: "solid" },
      style: {
        borderRadius: themeVars.feedback.radius.object.sm,
      },
    },
  ],
});

export const contentText = style({
  maxWidth: "90ch",
});

export const contentWrapper = style({
  display: "grid",
  gridTemplateRows: "0fr",
  transition: `grid-template-rows ${animationDuration} ${animationEasing}`,
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      transition: "none",
    },
  },
});

export const contentWrapperExpanded = style({
  gridTemplateRows: "1fr",
});

export const contentInner = style({
  overflow: "hidden",
  minHeight: 0,
});

export const contentSlot = style({
  opacity: 0,
  transition: `opacity ${animationDuration} ${animationEasing}`,
  transitionDelay: "50ms",
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      transition: "none",
    },
  },
});

export const contentSlotExpanded = style({
  opacity: 1,
});

export const content = style({
  selectors: {
    [`${root.classNames.variants.size.lg} &`]: {
      padding: themeVars.feedback.padding.lg,
      paddingBlockStart: themeVars.size.dimension[8],
    },
    [`${root.classNames.variants.size.md} &`]: {
      padding: themeVars.feedback.padding.md,
      paddingBlockStart: themeVars.size.dimension[8],
    },
    [`${root.classNames.variants.size.sm} &`]: {
      padding: themeVars.feedback.padding.sm,
      paddingBlockStart: themeVars.size.dimension[8],
    },
  },
});

export const chevronIcon = style({
  transition: `transform ${animationDuration} ${animationEasing}`,
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      transition: "none",
    },
  },
});

export const chevronIconExpanded = style({
  transform: "rotate(180deg)",
});

export type Variants = NonNullable<RecipeVariants<typeof root>>;
