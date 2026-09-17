import { style } from "@vanilla-extract/css";
import { themeVars } from "../../theme";
import { baseTextStyles } from "./base.css";

const baseHeading = style([
  baseTextStyles,
  {
    fontFamily: `${themeVars.font.family.base}, sans-serif`,
    fontWeight: themeVars.font.weight.bold,
    lineHeight: themeVars.size.lineHeight[120],
  },
]);

export const heading4XL = style([
  baseHeading,
  {
    fontSize: themeVars.typography.heading.size["4xl"],
    letterSpacing: themeVars.typography.heading.letterSpacing["4xl"],
  },
]);

export const heading3XL = style([
  baseHeading,
  {
    fontSize: themeVars.typography.heading.size["3xl"],
    letterSpacing: themeVars.typography.heading.letterSpacing["3xl"],
  },
]);

export const heading2XL = style([
  baseHeading,
  {
    fontSize: themeVars.typography.heading.size["2xl"],
    letterSpacing: themeVars.typography.heading.letterSpacing["2xl"],
  },
]);

export const headingXL = style([
  baseHeading,
  {
    fontSize: themeVars.typography.heading.size["xl"],
    letterSpacing: themeVars.typography.heading.letterSpacing["xl"],
  },
]);

export const headingLG = style([
  baseHeading,
  {
    fontSize: themeVars.typography.heading.size["lg"],
    letterSpacing: themeVars.typography.heading.letterSpacing["lg"],
  },
]);

export const headingMD = style([
  baseHeading,
  {
    fontSize: themeVars.typography.heading.size["md"],
    letterSpacing: themeVars.typography.heading.letterSpacing["md"],
  },
]);

export const headingSM = style([
  baseHeading,
  {
    fontSize: themeVars.typography.heading.size["sm"],
    letterSpacing: themeVars.typography.heading.letterSpacing["sm"],
  },
]);
