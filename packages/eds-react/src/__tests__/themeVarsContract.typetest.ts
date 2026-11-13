/* eslint-disable @typescript-eslint/no-restricted-imports -- pins the published contract to what Vanilla Extract infers from the raw token objects */
import lowDensityTokens from "@epicgames/eds-tokens/low-density/tokens";
import { createGlobalThemeContract } from "@vanilla-extract/css";
import { expectType } from "tsd-lite";
import { adaptInverseForeground } from "../theme/adaptInverse";
import { adaptTransparentPalette } from "../theme/adaptTransparentPalette";
import internalTokens from "../theme/internalTokens.css";
import { type themeVars as baseThemeVars } from "../theme/themeVars.css";

// The base `themeVars` contract carries a hand-spelled type (so the published
// declarations keep each token's JSDoc). This pins it to what Vanilla Extract
// infers from the token objects, so the public type cannot drift from the
// runtime contract.
const _inferredBase = createGlobalThemeContract(
  adaptInverseForeground(
    adaptTransparentPalette({
      ...lowDensityTokens,
      ...internalTokens.lowDensity,
    })
  )
);

/** Deeply flattens intersections so equal shapes compare as identical. */
type Flatten<T> = T extends string ? T : { [K in keyof T]: Flatten<T[K]> };

declare const flatBase: Flatten<typeof baseThemeVars>;

expectType<Flatten<typeof _inferredBase>>(flatBase);
