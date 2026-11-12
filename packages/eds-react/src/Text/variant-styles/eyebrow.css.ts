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

const eyebrowLGRamp = style({ fontSize: themeVars.size.font[14] });
const eyebrowMDRamp = style({ fontSize: themeVars.size.font[12] });
const eyebrowSMRamp = style({ fontSize: themeVars.size.font[10] });

export const eyebrowLG = style([baseEyebrow, eyebrowLGRamp]);
export const eyebrowMD = style([baseEyebrow, eyebrowMDRamp]);
export const eyebrowSM = style([baseEyebrow, eyebrowSMRamp]);

/** See `headingRamps` — the selector-safe single class per eyebrow ramp. */
export const eyebrowRamps = {
  eyebrowLG: eyebrowLGRamp,
  eyebrowMD: eyebrowMDRamp,
  eyebrowSM: eyebrowSMRamp,
};
