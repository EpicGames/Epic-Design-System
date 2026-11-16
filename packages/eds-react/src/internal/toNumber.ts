/**
 * Converts a numeric string literal type to its number literal type. Token
 * contracts are keyed by string (`"16"`) while the props that select a token
 * step take a number (`gap={16}`), so key unions need mapping before use.
 * Non-numeric keys resolve to `never`.
 */
export type ToNumber<S> = S extends `${infer N extends number}` ? N : never;
