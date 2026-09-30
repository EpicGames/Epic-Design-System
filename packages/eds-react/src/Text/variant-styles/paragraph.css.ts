import { style } from "@vanilla-extract/css";
import { themeVars } from "../../theme";
import { baseTextStyles } from "./base.css";

const baseParagraph = style([
  baseTextStyles,
  {
    fontFamily: `${themeVars.font.family.base}, sans-serif`,
    fontWeight: themeVars.font.weight.regular,
    lineHeight: themeVars.size.lineHeight[165],
  },
]);

const paragraph2XLRamp = style({
  fontSize: themeVars.typography.text.size["2xl"],
  letterSpacing: themeVars.typography.text.letterSpacing["2xl"],
});
const paragraphXLRamp = style({
  fontSize: themeVars.typography.text.size["xl"],
  letterSpacing: themeVars.typography.text.letterSpacing["xl"],
});
const paragraphLGRamp = style({
  fontSize: themeVars.typography.text.size["lg"],
  letterSpacing: themeVars.typography.text.letterSpacing["lg"],
});
const paragraphMDRamp = style({
  fontSize: themeVars.typography.text.size["md"],
  letterSpacing: themeVars.typography.text.letterSpacing["md"],
});
const paragraphSMRamp = style({
  fontSize: themeVars.typography.text.size["sm"],
  letterSpacing: themeVars.typography.text.letterSpacing["sm"],
});
const paragraphXSRamp = style({
  fontSize: themeVars.typography.text.size["xs"],
  letterSpacing: themeVars.typography.text.letterSpacing["xs"],
});

export const paragraph2XL = style([baseParagraph, paragraph2XLRamp]);
export const paragraphXL = style([baseParagraph, paragraphXLRamp]);
export const paragraphLG = style([baseParagraph, paragraphLGRamp]);
export const paragraphMD = style([baseParagraph, paragraphMDRamp]);
export const paragraphSM = style([baseParagraph, paragraphSMRamp]);
export const paragraphXS = style([baseParagraph, paragraphXSRamp]);

/** See `headingRamps` — the selector-safe single class per paragraph ramp. */
export const paragraphRamps = {
  paragraph2XL: paragraph2XLRamp,
  paragraphXL: paragraphXLRamp,
  paragraphLG: paragraphLGRamp,
  paragraphMD: paragraphMDRamp,
  paragraphSM: paragraphSMRamp,
  paragraphXS: paragraphXSRamp,
};
