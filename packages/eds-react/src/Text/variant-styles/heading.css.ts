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

// Ramp declarations live in standalone `style()`s: the build strips rule-less
// composition wrappers, but never a plain style, so these are safe to publish
// through `textClasses.variant`. Every family module here follows this shape.
const heading4XLRamp = style({
  fontSize: themeVars.typography.heading.size["4xl"],
  letterSpacing: themeVars.typography.heading.letterSpacing["4xl"],
});
const heading3XLRamp = style({
  fontSize: themeVars.typography.heading.size["3xl"],
  letterSpacing: themeVars.typography.heading.letterSpacing["3xl"],
});
const heading2XLRamp = style({
  fontSize: themeVars.typography.heading.size["2xl"],
  letterSpacing: themeVars.typography.heading.letterSpacing["2xl"],
});
const headingXLRamp = style({
  fontSize: themeVars.typography.heading.size["xl"],
  letterSpacing: themeVars.typography.heading.letterSpacing["xl"],
});
const headingLGRamp = style({
  fontSize: themeVars.typography.heading.size["lg"],
  letterSpacing: themeVars.typography.heading.letterSpacing["lg"],
});
const headingMDRamp = style({
  fontSize: themeVars.typography.heading.size["md"],
  letterSpacing: themeVars.typography.heading.letterSpacing["md"],
});
const headingSMRamp = style({
  fontSize: themeVars.typography.heading.size["sm"],
  letterSpacing: themeVars.typography.heading.letterSpacing["sm"],
});

export const heading4XL = style([baseHeading, heading4XLRamp]);
export const heading3XL = style([baseHeading, heading3XLRamp]);
export const heading2XL = style([baseHeading, heading2XLRamp]);
export const headingXL = style([baseHeading, headingXLRamp]);
export const headingLG = style([baseHeading, headingLGRamp]);
export const headingMD = style([baseHeading, headingMDRamp]);
export const headingSM = style([baseHeading, headingSMRamp]);

/**
 * The selector-safe single class per heading ramp. `variant-styles/index.ts`
 * peels this off the module namespace so it does not become a public `variant`.
 */
export const headingRamps = {
  heading4XL: heading4XLRamp,
  heading3XL: heading3XLRamp,
  heading2XL: heading2XLRamp,
  headingXL: headingXLRamp,
  headingLG: headingLGRamp,
  headingMD: headingMDRamp,
  headingSM: headingSMRamp,
};
