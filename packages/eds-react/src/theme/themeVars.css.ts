import lowDensityTokens from "@epicgames/eds-tokens/low-density/tokens";
import { createGlobalThemeContract } from "@vanilla-extract/css";
import type { ToNumber } from "../internal/toNumber";
import internalTokens from "./internalTokens.css";
import { themeVarPrefix } from "./themeVarPrefix";
import {
  adaptInverseForeground,
  type AdaptedInverseForeground,
} from "./adaptInverse";
import {
  adaptTransparentPalette,
  type AdaptedTransparentPalette,
} from "./adaptTransparentPalette";
import type { CssVarContract } from "./cssVarContract";
import type { LowDensityTokens } from "./tokenTypes.generated";

/**
 * The token object the contract is created from, spelled as a type so the
 * published declarations name it, and keep each token's JSDoc, instead of
 * inlining an undocumented copy. `internalTokens` adds `control.label.minHeight`.
 */
type ThemeVarsSource = AdaptedInverseForeground<
  AdaptedTransparentPalette<
    Omit<LowDensityTokens, "control"> & {
      control: LowDensityTokens["control"] & {
        label: { minHeight: string };
      };
    }
  >
>;

export const themeVars: CssVarContract<ThemeVarsSource> =
  createGlobalThemeContract(
    adaptInverseForeground(
      adaptTransparentPalette({
        ...lowDensityTokens,
        ...internalTokens.lowDensity,
      })
    ),
    (_, path) => [themeVarPrefix, ...path].join("-")
  );
export type ThemeVars = typeof themeVars;
type DimensionTokensString = keyof (typeof themeVars)["size"]["dimension"];
export type DimensionTokens = Exclude<ToNumber<DimensionTokensString>, "px">;
