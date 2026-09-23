import { globalStyle, style } from "@vanilla-extract/css";
import { themeVars } from "../../theme";

export const baseTextStyles = style({
  WebkitFontSmoothing: "antialiased", // For Chrome and Safari - affects macOS only.
  // @ts-ignore
  "-moz-osx-font-smoothing": "antialiased", // For Firefox - affects macOS only.
});

globalStyle(`${baseTextStyles} b`, { fontWeight: themeVars.font.weight.bold });
