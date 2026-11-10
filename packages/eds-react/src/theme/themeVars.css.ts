import lowDensityTokens from "@epicgames/eds-tokens/low-density/tokens";
import { createThemeContract } from "@vanilla-extract/css";
import type { ToNumber } from "../internal/toNumber";
import internalTokens from "./internalTokens.css";
import { adaptInverseForeground } from "./adaptInverse";
import { adaptTransparentPalette } from "./adaptTransparentPalette";

export const themeVars = createThemeContract(
  adaptInverseForeground(
    adaptTransparentPalette({
      ...lowDensityTokens,
      ...internalTokens.lowDensity,
    })
  )
);
export type ThemeVars = typeof themeVars;
type DimensionTokensString = keyof (typeof themeVars)["size"]["dimension"];
export type DimensionTokens = Exclude<ToNumber<DimensionTokensString>, "px">;
