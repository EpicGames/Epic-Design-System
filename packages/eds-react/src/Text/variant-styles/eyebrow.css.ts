import { style } from "@vanilla-extract/css";
import { themeVars } from "../../theme";
import { baseTextStyles } from "./base.css";

const baseEyebrow = style([
  baseTextStyles,
  {
    fontFamily: `${themeVars.font.family.base}, sans-serif`,
    fontWeight: themeVars.font.weight.bold,
    lineHeight: themeVars.size.lineHeight[100],
    letterSpacing: themeVars.size.letterSpacing["010"],
    textTransform: "uppercase",
  },
]);

export const eyebrowLG = style([
  baseEyebrow,
  { fontSize: themeVars.size.font[14] },
]);

export const eyebrowMD = style([
  baseEyebrow,
  { fontSize: themeVars.size.font[12] },
]);

export const eyebrowSM = style([
  baseEyebrow,
  { fontSize: themeVars.size.font[10] },
]);
