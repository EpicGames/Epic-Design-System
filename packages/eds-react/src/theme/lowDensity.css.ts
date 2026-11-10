import tokensLowDensity from "@epicgames/eds-tokens/low-density/tokens";
import { assignVars, style } from "@vanilla-extract/css";
import { themeVars } from "./themeVars.css";
import internalTokens from "./internalTokens.css";
import { adaptInverseForeground } from "./adaptInverse";
import { adaptTransparentPalette } from "./adaptTransparentPalette";

// The low-density theme class assigns the density token contract.
export const lowDensityThemeClass = style({
  vars: {
    ...assignVars(
      themeVars,
      adaptInverseForeground(
        adaptTransparentPalette({
          ...tokensLowDensity,
          ...internalTokens.lowDensity,
        })
      )
    ),
  },
});
