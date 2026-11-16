import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { uiSM } from "../Text/variant-styles/ui.css";
import { tooltipZIndex } from "../internal/consts";

export const content = style([
  uiSM,
  {
    maxWidth: "360px", // ~60 character line length
    background: themeVars.color.background.elevated.high,
    borderRadius: themeVars.feedback.tooltip.radius,
    padding: `${themeVars.feedback.tooltip.padding.topBottom} ${themeVars.feedback.tooltip.padding.startEnd}`,
    boxShadow: themeVars.shadow.bottom.sm,
    color: themeVars.color.foreground.primary,
    display: "flex",
    alignItems: "center",
    zIndex: tooltipZIndex,
  },
]);

export const arrow = style({
  fill: themeVars.color.background.elevated.high,
  width: themeVars.feedback.pointer.width,
  height: themeVars.feedback.pointer.height,
  filter: `drop-shadow(0px 1px 1px ${themeVars.color.transparent.dark["010"]})`,
  visibility: "visible",
});
