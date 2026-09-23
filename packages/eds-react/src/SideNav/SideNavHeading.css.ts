import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const headingContainer = style({
  display: "flex",
  alignItems: "center",
  gap: themeVars.size.dimension[8],
  paddingInlineStart: themeVars.size.dimension[16],
  paddingInlineEnd: themeVars.size.dimension[12],
  minHeight: themeVars.navigation.area.md,
  backgroundColor: themeVars.color.background.fill.transparent.default,
  margin: 0,
});

export const label = style({
  flex: "1 0 0",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  minWidth: 0,
});
