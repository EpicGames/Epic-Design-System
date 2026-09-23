import { style } from "@vanilla-extract/css";
import { themeVars } from "../../theme";
import * as paragraphClasses from "./paragraph.css";
import { baseTextStyles } from "./base.css";

export const codeBlock = style([
  baseTextStyles,
  {
    fontFamily: themeVars.font.family.code,
    fontSize: themeVars.typography.code.md,
    fontWeight: themeVars.font.weight.regular,
    lineHeight: themeVars.size.lineHeight[150],
    letterSpacing: themeVars.size.letterSpacing["0"],

    selectors: {
      // Line height for inline code block
      [`:where(p, ${Object.values(paragraphClasses).join(", ")}) &`]: {
        lineHeight: themeVars.size.lineHeight[165],
      },
    },
  },
]);
