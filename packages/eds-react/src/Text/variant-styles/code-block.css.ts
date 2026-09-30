import { style } from "@vanilla-extract/css";
import { themeVars } from "../../theme";
import * as paragraphModule from "./paragraph.css";
import { baseTextStyles } from "./base.css";

// `paragraphRamps` is an object, not a class string — keep it out of the
// selector list below.
const paragraphSelectors = Object.values(paragraphModule).filter(
  (value): value is string => typeof value === "string"
);

export const codeBlockRamp = style({
  fontFamily: themeVars.font.family.code,
  fontSize: themeVars.typography.code.md,
  fontWeight: themeVars.font.weight.regular,
  lineHeight: themeVars.size.lineHeight[150],
  letterSpacing: themeVars.size.letterSpacing["0"],

  selectors: {
    // Line height for inline code block
    [`:where(p, ${paragraphSelectors.join(", ")}) &`]: {
      lineHeight: themeVars.size.lineHeight[165],
    },
  },
});

export const codeBlock = style([baseTextStyles, codeBlockRamp]);
