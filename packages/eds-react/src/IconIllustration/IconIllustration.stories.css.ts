import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const wrapperStyles = style({
  margin: themeVars.size.dimension[20],
});

export const cardStyles = style({
  padding: themeVars.size.dimension[28],
  borderRadius: themeVars.size.borderRadius[16],
  backgroundColor: themeVars.color.background.elevated.medium,
  maxWidth: 300,
});
