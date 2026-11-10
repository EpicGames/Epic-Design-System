import tokensHighDensity from "@epicgames/eds-tokens/high-density/tokens";
import { assignVars, style } from "@vanilla-extract/css";
import { themeVars } from "./themeVars.css";
import internalTokens from "./internalTokens.css";
import { adaptInverseForeground } from "./adaptInverse";
import { adaptTransparentPalette } from "./adaptTransparentPalette";

// The high-density theme class assigns the density token contract.
export const highDensityThemeClass = style({
  vars: {
    ...assignVars(
      themeVars,
      adaptInverseForeground(
        adaptTransparentPalette({
          ...tokensHighDensity,
          ...internalTokens.highDensity,
        })
      )
    ),
  },
});
