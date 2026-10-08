import StyleDictionary from "style-dictionary";

/**
 * Custom formatter that emits the group-iterable Sass token surface: one flat
 * `$<kebab-name>: <value> !default;` declaration per token followed by a nested
 * `$tokens: (...)` map whose leaves reference those flat variables.
 *
 * Both halves come from Style Dictionary's own built-in `scss/map-deep` format,
 * so a Style Dictionary upgrade cannot leave a stale hand-rolled serializer
 * behind. All this formatter adds is the leaf shape: every value is rewritten to
 * `var(--<token-name>, <concrete value>)` before the built-in runs.
 *
 * Why the rewrite happens here and not in a value transform: Style Dictionary
 * resolves a token reference by substituting the *transformed* value of the
 * token it points at. A value transform would therefore make every aliased
 * token inherit the primitive's custom property — `$action-area-5xl` would come
 * out as `var(--size-dimension-48, 3rem)` instead of
 * `var(--action-area-5xl, 3rem)`, pointing at a density-invariant primitive and
 * silently breaking the runtime density switching this file exists to preserve.
 * By the time a format runs, values are fully resolved and each token's own
 * `name` is set, so wrapping here is both correct and reference-safe.
 *
 * Name parity with `tokens.css` stays structural: `token.name` is produced by
 * `name/kebab` in the built-in `scss` transform group, which is
 * element-for-element identical to the `css` group the `tokens.css` platform
 * uses. The map cannot reference a name the CSS output does not declare.
 *
 * Example output:
 * $action-area-5xl: var(--action-area-5xl, 3rem) !default;
 *
 * $tokens: (
 *   'action': (
 *     'area': (
 *       '5xl': $action-area-5xl
 *     )
 *   )
 * );
 */

/**
 * Clone a token with its value replaced by a `var()` reference to its own
 * custom property, keeping the concrete value as the fallback.
 */
const wrapToken = (token, valueKey) => ({
  ...token,
  [valueKey]: `var(--${token.name}, ${token[valueKey]})`,
});

/**
 * Deep-clone the nested token tree, wrapping every leaf. `cache` records
 * original leaf -> wrapped clone so `allTokens` can be remapped in its original
 * order, keeping the flat declarations and the map in agreement.
 */
const wrapTree = (node, valueKey, cache) => {
  if (node === null || typeof node !== "object" || Array.isArray(node)) {
    return node;
  }

  // Leaf detection has to match the built-in template's, which keys off the
  // presence of `value` / `$value` depending on `usesDtcg`.
  if (Object.hasOwn(node, valueKey)) {
    const wrapped = wrapToken(node, valueKey);
    cache.set(node, wrapped);
    return wrapped;
  }

  return Object.fromEntries(
    Object.keys(node).map(key => [key, wrapTree(node[key], valueKey, cache)])
  );
};

const scssMapDeep = args => {
  const { dictionary, options = {} } = args;
  const valueKey = options.usesDtcg ? "$value" : "value";

  const cache = new Map();
  const tokens = wrapTree(dictionary.tokens, valueKey, cache);
  const allTokens = dictionary.allTokens.map(
    token => cache.get(token) ?? wrapToken(token, valueKey)
  );

  return StyleDictionary.hooks.formats["scss/map-deep"]({
    ...args,
    dictionary: { ...dictionary, tokens, allTokens },
  });
};

export default scssMapDeep;
