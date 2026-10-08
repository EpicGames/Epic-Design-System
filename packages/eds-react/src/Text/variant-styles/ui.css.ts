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

const uiLGMetrics = {
  fontSize: themeVars.typography.ui.size["lg"],
  lineHeight: themeVars.typography.ui.lineHeight["lg"],
  letterSpacing: themeVars.typography.ui.letterSpacing["lg"],
};
const uiMDMetrics = {
  fontSize: themeVars.typography.ui.size["md"],
  lineHeight: themeVars.typography.ui.lineHeight["md"],
  letterSpacing: themeVars.typography.ui.letterSpacing["md"],
};
const uiSMMetrics = {
  fontSize: themeVars.typography.ui.size["sm"],
  lineHeight: themeVars.typography.ui.lineHeight["sm"],
  letterSpacing: themeVars.typography.ui.letterSpacing["sm"],
};
const uiXSMetrics = {
  fontSize: themeVars.typography.ui.size["xs"],
  lineHeight: themeVars.typography.ui.lineHeight["xs"],
  letterSpacing: themeVars.typography.ui.letterSpacing["xs"],
};

const tabularNums = {
  fontVariantNumeric: "lining-nums tabular-nums",
} as const;
const mediumWeight = { fontWeight: themeVars.font.weight.medium };
const boldWeight = { fontWeight: themeVars.font.weight.bold };

// Each leaf repeats its ramp's metrics so a consumer rule keyed on it
// overrides size too. Order is load-bearing: two ramps can land on one element
// (Tag at size sm rendered as Button), so groups run largest first and the
// smallest wins. `verify:class-contracts` fails the build if a group moves.
const uiLGRamp = style(uiLGMetrics);
const uiLGTabularRamp = style({ ...uiLGMetrics, ...tabularNums });
const uiLGMediumRamp = style({ ...uiLGMetrics, ...mediumWeight });
const uiLGBoldRamp = style({ ...uiLGMetrics, ...boldWeight });

const uiMDRamp = style(uiMDMetrics);
const uiMDTabularRamp = style({ ...uiMDMetrics, ...tabularNums });
const uiMDMediumRamp = style({ ...uiMDMetrics, ...mediumWeight });
const uiMDBoldRamp = style({ ...uiMDMetrics, ...boldWeight });

const uiSMRamp = style(uiSMMetrics);
const uiSMTabularRamp = style({ ...uiSMMetrics, ...tabularNums });
const uiSMMediumRamp = style({ ...uiSMMetrics, ...mediumWeight });
const uiSMBoldRamp = style({ ...uiSMMetrics, ...boldWeight });

const uiXSRamp = style(uiXSMetrics);
const uiXSTabularRamp = style({ ...uiXSMetrics, ...tabularNums });
const uiXSMediumRamp = style({ ...uiXSMetrics, ...mediumWeight });
const uiXSBoldRamp = style({ ...uiXSMetrics, ...boldWeight });

// The leaves above order weight by ramp size; this shared pair, Bold last,
// makes Bold win regardless of which ramp carries it.
const weightMedium = style(mediumWeight);
const weightBold = style(boldWeight);

export const uiLG = style([baseUI, uiLGRamp]);
export const uiMD = style([baseUI, uiMDRamp]);
export const uiSM = style([baseUI, uiSMRamp]);
export const uiXS = style([baseUI, uiXSRamp]);

export const uiLGTabular = style([uiLG, uiLGTabularRamp]);
export const uiMDTabular = style([uiMD, uiMDTabularRamp]);
export const uiSMTabular = style([uiSM, uiSMTabularRamp]);
export const uiXSTabular = style([uiXS, uiXSTabularRamp]);

export const uiXSMedium = style([uiXS, uiXSMediumRamp, weightMedium]);
export const uiXSBold = style([uiXS, uiXSBoldRamp, weightBold]);

export const uiSMMedium = style([uiSM, uiSMMediumRamp, weightMedium]);
export const uiSMBold = style([uiSM, uiSMBoldRamp, weightBold]);

export const uiMDMedium = style([uiMD, uiMDMediumRamp, weightMedium]);
export const uiMDBold = style([uiMD, uiMDBoldRamp, weightBold]);

export const uiLGMedium = style([uiLG, uiLGMediumRamp, weightMedium]);
export const uiLGBold = style([uiLG, uiLGBoldRamp, weightBold]);

/** See `headingRamps` — the selector-safe single class per UI ramp. */
export const uiRamps = {
  uiLG: uiLGRamp,
  uiMD: uiMDRamp,
  uiSM: uiSMRamp,
  uiXS: uiXSRamp,
  uiLGTabular: uiLGTabularRamp,
  uiMDTabular: uiMDTabularRamp,
  uiSMTabular: uiSMTabularRamp,
  uiXSTabular: uiXSTabularRamp,
  uiLGMedium: uiLGMediumRamp,
  uiMDMedium: uiMDMediumRamp,
  uiSMMedium: uiSMMediumRamp,
  uiXSMedium: uiXSMediumRamp,
  uiLGBold: uiLGBoldRamp,
  uiMDBold: uiMDBoldRamp,
  uiSMBold: uiSMBoldRamp,
  uiXSBold: uiXSBoldRamp,
};
