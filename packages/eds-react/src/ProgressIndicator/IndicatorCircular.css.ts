import { keyframes, style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

// Circular indicator styles
const circularIndeterminate = keyframes({
  from: { transform: `rotate(0deg)` },
  to: { transform: `rotate(360deg)` },
});

export const circularIndicator = {
  root: style({
    width: themeVars.status.track.area,
    height: themeVars.status.track.area,
  }),
  track: style({
    stroke: themeVars.color.background.fill.subtle.default,
    strokeWidth: themeVars.size.borderWidth[2],
    fill: "transparent",
  }),
  progress: style({
    // Use a specific value due to a Safari bug where `transform-origin` in SVG breaks with zoom
    transformOrigin: `${themeVars.size.dimension[12]} ${themeVars.size.dimension[12]}`,
    fill: "transparent",
    stroke: themeVars.color.background.fill.accent.primary.default,
    strokeWidth: themeVars.size.borderWidth[2],
    strokeLinecap: "round",
    transform: "rotate(-90deg)", // Start at top
  }),
  indeterminate: style({
    animationDuration: themeVars.animation.duration[1000],
    animationIterationCount: "infinite",
    animationTimingFunction: themeVars.animation.easing.linear,
    animationName: circularIndeterminate,
  }),
};
