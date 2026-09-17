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

export const paragraph2XL = style([
  baseParagraph,
  {
    fontSize: themeVars.typography.text.size["2xl"],
    letterSpacing: themeVars.typography.text.letterSpacing["2xl"],
  },
]);

export const paragraphXL = style([
  baseParagraph,
  {
    fontSize: themeVars.typography.text.size["xl"],
    letterSpacing: themeVars.typography.text.letterSpacing["xl"],
  },
]);

export const paragraphLG = style([
  baseParagraph,
  {
    fontSize: themeVars.typography.text.size["lg"],
    letterSpacing: themeVars.typography.text.letterSpacing["lg"],
  },
]);

export const paragraphMD = style([
  baseParagraph,
  {
    fontSize: themeVars.typography.text.size["md"],
    letterSpacing: themeVars.typography.text.letterSpacing["md"],
  },
]);

export const paragraphSM = style([
  baseParagraph,
  {
    fontSize: themeVars.typography.text.size["sm"],
    letterSpacing: themeVars.typography.text.letterSpacing["sm"],
  },
]);

export const paragraphXS = style([
  baseParagraph,
  {
    fontSize: themeVars.typography.text.size["xs"],
    letterSpacing: themeVars.typography.text.letterSpacing["xs"],
  },
]);
