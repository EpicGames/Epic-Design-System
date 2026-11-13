import type { LowDensityTokens } from "./tokenTypes.generated";

type Tokens = LowDensityTokens;

/** The token object `adaptTransparentPalette` returns for `T`. */
export type AdaptedTransparentPalette<T extends Tokens> = T & {
  color: {
    transparent: {
      palette: { [k: string]: string };
      paletteAlpha: Tokens["color"]["transparent"]["palette"];
    };
  };
};

/**
 * TODO(v4): remove this compatibility shim.
 *
 * `@epicgames/eds-tokens` restructured `color.transparent.palette.<color>` from a
 * single opaque leaf into nested alpha steps `{ "010", "020", "040" }`.
 * Surfacing that shape directly on the public `themeVars` contract would be a
 * breaking change, because `themeVars.color.transparent.palette.<color>` has
 * always been a (string) leaf.
 *
 * To keep the change non-breaking, this shim restores `transparent.palette.<color>`
 * as the original opaque leaf (mapped to `color.palette.<color>.400`, which is the
 * value it always held) and exposes the new alpha steps under a sibling group,
 * `transparent.paletteAlpha.<color>.{010,020,040}`.
 *
 * In v4, delete this shim, let the nested shape surface on `themeVars`, repoint
 * consumers from `transparent.paletteAlpha.<color>` to `transparent.palette.<color>`,
 * and drop the opaque back-compat leaf.
 */
export const adaptTransparentPalette = <T extends Tokens>(
  tokens: T
): AdaptedTransparentPalette<T> => {
  const { palette: alpha, ...restTransparent } = tokens.color.transparent;
  const mainPalette = tokens.color.palette as Record<
    string,
    Record<string, string>
  >;
  const opaque = Object.fromEntries(
    Object.keys(alpha).map(color => [color, mainPalette[color]["400"]])
  );
  return {
    ...tokens,
    color: {
      ...tokens.color,
      transparent: {
        ...restTransparent,
        palette: opaque,
        paletteAlpha: alpha,
      },
    },
  };
};
