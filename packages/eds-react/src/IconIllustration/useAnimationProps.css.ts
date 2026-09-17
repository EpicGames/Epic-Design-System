import { style } from "@vanilla-extract/css";

export const animationProps = style({
  transitionProperty: "transform",
  transitionTimingFunction: "ease-in-out",
  transformOrigin: "center center",
  transform: "none",
});
