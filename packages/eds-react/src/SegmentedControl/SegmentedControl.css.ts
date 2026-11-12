import { recipe } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const animated = recipe({
  variants: {
    animating: {
      true: {},
      false: {},
    },
  },
});

export const group = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    gap: themeVars.size.dimension[2],
    padding: themeVars.size.dimension[2],
    boxSizing: "border-box",
    borderColor: themeVars.color.border.subtle,
    borderStyle: "solid",
    borderWidth: themeVars.size.borderWidth.ui.sm,
    borderRadius: themeVars.size.borderRadius.full,
    backgroundColor: themeVars.color.background.fill.input,
    position: "relative",
  },
  variants: {
    size: {
      md: {
        height: themeVars.selection.area.external.xl,
      },
      sm: {
        height: themeVars.selection.area.external.lg,
      },
    },
    layout: {
      "label-only": {},
      "icon-and-label": {},
      "icon-only": {
        width: "fit-content",
      },
    },
    fullWidth: {
      true: {
        width: "100%",
      },
      false: {
        width: "fit-content",
        maxWidth: "100%",
      },
    },
  },
  compoundVariants: [
    // `icon-only` is always content-sized; `fullWidth` is a no-op for it.
    // Re-assert `fit-content` so it wins over `fullWidth: true`'s `width: 100%`
    // regardless of recipe variant source order.
    {
      variants: { layout: "icon-only", fullWidth: true },
      style: { width: "fit-content" },
    },
  ],
});

export const animatedIndicator = style({
  position: "absolute",
  insetInlineStart: 0,
  insetBlockStart: 0,
  borderRadius: themeVars.size.borderRadius.full,
  backgroundColor: themeVars.color.background.fill.strong.default,
  transitionDuration: themeVars.animation.duration[150],
  transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
  transitionProperty: "transform, width",
  pointerEvents: "none",
  zIndex: 0,
  opacity: 0,
  selectors: {
    [`${animated.classNames.variants.animating.true} &`]: {
      opacity: 1,
    },
  },
});
