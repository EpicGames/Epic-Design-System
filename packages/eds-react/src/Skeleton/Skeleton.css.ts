import { createVar, fallbackVar, keyframes } from "@vanilla-extract/css";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { recipe } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";

export const skeletonHeightVar = createVar();
export const skeletonWidthVar = createVar();

const pulse = keyframes({
  "0%": {
    opacity: 1,
  },
  "100%": {
    opacity: themeVars.opacity.loading,
  },
});

export const skeletonClasses = recipe({
  base: {
    backgroundColor: themeVars.color.background.fill.subtle.default,
    overflow: "hidden",
    width: "100%",
    height: "100%",
    animationName: pulse,
    animationDuration: themeVars.animation.duration[750],
    animationTimingFunction: themeVars.animation.easing.easeInOutQuad,
    // TODO: Replace with themeVars.animation.delay[300] when token exists
    animationDelay: "300ms",
    animationIterationCount: "infinite",
    animationDirection: "alternate",
  },
  variants: {
    variant: {
      rectangle: {
        borderRadius: themeVars.size.borderRadius[6],
        height: fallbackVar(skeletonHeightVar, themeVars.size.dimension[24]),
        minWidth: fallbackVar(skeletonWidthVar, "auto"),
      },
      circle: {
        borderRadius: themeVars.size.borderRadius.full,
        aspectRatio: "1 / 1",
        height: fallbackVar(skeletonHeightVar, "auto"),
        width: "auto",
      },
      square: {
        borderRadius: themeVars.size.borderRadius[6],
        aspectRatio: "1 / 1",
        height: fallbackVar(skeletonHeightVar, "auto"),
        width: "auto",
      },
      text: {},
    },
  },
});

export type SkeletonVariant = NonNullable<
  RecipeVariants<typeof skeletonClasses>
>["variant"];

export const textLineClass = recipe({
  base: {
    backgroundColor: themeVars.color.background.fill.subtle.default,
    borderRadius: themeVars.size.borderRadius[4],
    height: fallbackVar(skeletonHeightVar, themeVars.size.dimension[20]),
    width: "100%",
    flexShrink: 0,
    animationName: pulse,
    animationDuration: themeVars.animation.duration[750],
    animationTimingFunction: themeVars.animation.easing.easeInOutQuad,
    // TODO: Replace with themeVars.animation.delay[300] when token exists
    animationDelay: "300ms",
    animationIterationCount: "infinite",
    animationDirection: "alternate",
  },
  variants: {
    isShort: {
      true: {
        width: "50%",
      },
      false: {},
    },
  },
});
