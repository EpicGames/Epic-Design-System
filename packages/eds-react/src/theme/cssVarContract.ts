type Primitive = string | boolean | number | null | undefined;

/**
 * The type Vanilla Extract's `createGlobalThemeContract` returns for a token object
 * `T`: every leaf becomes a CSS variable reference. It is declared here rather
 * than imported from `@vanilla-extract/css`, a devDependency, so the published
 * declarations can name the contract and keep each token's JSDoc.
 */
export type CssVarContract<T> = {
  [K in keyof T]: T[K] extends Primitive
    ? `var(--${string})`
    : T[K] extends Record<string | number, unknown>
      ? CssVarContract<T[K]>
      : never;
};
