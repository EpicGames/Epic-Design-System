import { recipe } from "@vanilla-extract/recipes";
import { keyframes, style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

// Linear indicator styles
const linearIndeterminate = keyframes({
  "0%": { transform: `translateX(-100%)` },
  "75%, 100%": { transform: `translateX(100%)` },
});

export const linearIndicator = {
  track: style({
    width: "100%",
    height: themeVars.size.dimension[4],
    borderRadius: themeVars.size.borderRadius.full,
    backgroundColor: themeVars.color.background.fill.subtle.default,
    overflow: "hidden",
  }),
  progress: recipe({
    base: {
      width: "100%",
      height: "100%",
      backgroundColor: themeVars.color.background.fill.accent.primary.default,
      borderRadius: themeVars.size.borderRadius.full,
    },
    variants: {
      error: {
        true: {
          backgroundColor:
            themeVars.color.background.fill.critical.primary.default,
          animationPlayState: "paused",
        },
        false: {},
      },
    },
  }),
  indeterminate: style({
    animationDuration: themeVars.animation.duration[1000],
    animationIterationCount: "infinite",
    animationTimingFunction: themeVars.animation.easing.easeInOutQuad,
    animationName: linearIndeterminate,
  }),
};
