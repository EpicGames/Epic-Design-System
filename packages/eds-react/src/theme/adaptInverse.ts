type InverseForegroundTokens = {
  color: {
    foreground: {
      inverse: { primary: string; secondary: string };
    };
  };
};

/** The token object `adaptInverseForeground` returns for `T`. */
export type AdaptedInverseForeground<T extends InverseForegroundTokens> = T & {
  color: {
    foreground: {
      inverse: string;
      inverseSecondary: string;
    };
  };
};

/**
 * TODO(v4): remove this compatibility shim.
 *
 * `@epicgames/eds-tokens` exposes `color.foreground.inverse` as a nested
 * `{ primary, secondary }` group. Surfacing that shape directly on the public
 * `themeVars` contract would be a breaking change, because
 * `themeVars.color.foreground.inverse` has always been a (string) leaf.
 *
 * To keep the change non-breaking, this shim flattens the group back: it keeps
 * `foreground.inverse` as the leaf it has always been (mapped to the `primary`
 * value) and exposes the new value as a sibling `foreground.inverseSecondary`.
 * `background.fill.subtleInverse` is additive and needs no adaptation.
 *
 * In v4, delete this shim, let the nested shape surface on `themeVars`, and
 * repoint consumers from `foreground.inverse` to `foreground.inverse.primary`.
 */
export const adaptInverseForeground = <T extends InverseForegroundTokens>(
  tokens: T
): AdaptedInverseForeground<T> => ({
  ...tokens,
  color: {
    ...tokens.color,
    foreground: {
      ...tokens.color.foreground,
      inverse: tokens.color.foreground.inverse.primary,
      inverseSecondary: tokens.color.foreground.inverse.secondary,
    },
  },
});
