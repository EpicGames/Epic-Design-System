import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const characterCounter = style({
  display: "flex",
  flex: "0 0 auto",
  marginInlineStart: "auto",
  gap: themeVars.size.dimension[1],

  // Reduce label changing wrapping while typing
  minWidth: "3ch",
  textAlign: "end",
});

export const excessCharacters = style({
  color: themeVars.color.foreground.critical,
});

export const disabled = style({
  color: themeVars.color.foreground.disabled.default,
});

export const divider = style({
  whiteSpace: "pre",
});
