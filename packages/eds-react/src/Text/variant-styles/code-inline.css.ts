import { style } from "@vanilla-extract/css";
import { themeVars } from "../../theme";
import { baseTextStyles } from "./base.css";

export const codeInlineRamp = style({
  fontFamily: themeVars.font.family.code,
  fontSize: themeVars.typography.code.md,
  fontWeight: themeVars.font.weight.regular,
  lineHeight: "inherit",
  letterSpacing: themeVars.size.letterSpacing["0"],
});

export const codeInline = style([baseTextStyles, codeInlineRamp]);
