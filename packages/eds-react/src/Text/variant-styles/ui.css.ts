import { style } from "@vanilla-extract/css";
import { themeVars } from "../../theme";
import { baseTextStyles } from "./base.css";

const baseUI = style([
  baseTextStyles,
  {
    fontFamily: `${themeVars.font.family.base}, sans-serif`,
    fontWeight: themeVars.font.weight.regular,
  },
]);

export const uiLG = style([
  baseUI,
  {
    fontSize: themeVars.typography.ui.size["lg"],
    lineHeight: themeVars.typography.ui.lineHeight["lg"],
    letterSpacing: themeVars.typography.ui.letterSpacing["lg"],
  },
]);

export const uiMD = style([
  baseUI,
  {
    fontSize: themeVars.typography.ui.size["md"],
    lineHeight: themeVars.typography.ui.lineHeight["md"],
    letterSpacing: themeVars.typography.ui.letterSpacing["md"],
  },
]);

export const uiSM = style([
  baseUI,
  {
    fontSize: themeVars.typography.ui.size["sm"],
    lineHeight: themeVars.typography.ui.lineHeight["sm"],
    letterSpacing: themeVars.typography.ui.letterSpacing["sm"],
  },
]);

export const uiXS = style([
  baseUI,
  {
    fontSize: themeVars.typography.ui.size["xs"],
    lineHeight: themeVars.typography.ui.lineHeight["xs"],
    letterSpacing: themeVars.typography.ui.letterSpacing["xs"],
  },
]);

export const uiLGTabular = style([
  uiLG,
  {
    fontVariantNumeric: "lining-nums tabular-nums",
  },
]);

export const uiMDTabular = style([
  uiMD,
  {
    fontVariantNumeric: "lining-nums tabular-nums",
  },
]);

export const uiSMTabular = style([
  uiSM,
  {
    fontVariantNumeric: "lining-nums tabular-nums",
  },
]);

export const uiXSTabular = style([
  uiXS,
  {
    fontVariantNumeric: "lining-nums tabular-nums",
  },
]);

const weightMedium = style({ fontWeight: themeVars.font.weight.medium });
export const uiLGMedium = style([uiLG, weightMedium]);
export const uiMDMedium = style([uiMD, weightMedium]);
export const uiSMMedium = style([uiSM, weightMedium]);
export const uiXSMedium = style([uiXS, weightMedium]);

const weightBold = style({ fontWeight: themeVars.font.weight.bold });
export const uiLGBold = style([uiLG, weightBold]);
export const uiMDBold = style([uiMD, weightBold]);
export const uiSMBold = style([uiSM, weightBold]);
export const uiXSBold = style([uiXS, weightBold]);
