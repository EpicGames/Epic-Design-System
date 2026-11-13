// Shared serializer for the JS-family token formatters (jsObject, jsObjectEsm,
// tsTypes). It reproduces `JSON.stringify(value, null, 2)` layout key by key
// and writes a JSDoc block above every leaf that carries a description, so a
// consumer's editor shows the token's copy on hover. Stripping those blocks
// yields exactly the JSON.stringify output.

const INDENT = "  ";

/**
 * The description of a token: DTCG `$description`, then `description`, then
 * Style Dictionary's `comment` (the field `/import-tokens` writes). The first
 * non-empty string wins.
 *
 * @param {unknown} token
 * @returns {string | undefined}
 */
export const tokenDescription = token => {
  if (!token || typeof token !== "object") return undefined;
  for (const key of ["$description", "description", "comment"]) {
    const value = /** @type {Record<string, unknown>} */ (token)[key];
    if (typeof value === "string" && value.trim() !== "") return value;
  }
  return undefined;
};

/**
 * Renders a description as a JSDoc block at `indent`. `*\/` is escaped so the
 * text cannot close the comment early.
 *
 * @param {string} description
 * @param {string} indent
 * @returns {string}
 */
export const renderJsDoc = (description, indent) => {
  const lines = description
    .replace(/\*\//g, "*\\/")
    .split(/\r?\n/)
    .map(line => line.trimEnd());
  if (lines.length === 1) return `${indent}/** ${lines[0]} */\n`;
  return (
    `${indent}/**\n` +
    lines.map(line => `${indent} *${line ? ` ${line}` : ""}`).join("\n") +
    `\n${indent} */\n`
  );
};

/**
 * A token leaf. Its `value` is serialized as JSON unless `raw` is given, in
 * which case `raw` is emitted verbatim (the d.ts formatter's bare `string`).
 * `description` (when set) becomes a JSDoc block above its key.
 */
export class Leaf {
  /**
   * @param {{ value?: unknown, raw?: string, description?: string }} leaf
   */
  constructor({ value, raw, description }) {
    this.value = value;
    this.raw = raw;
    this.description = description;
  }
}

/** @param {unknown} value @param {string} indent */
const json = (value, indent) => {
  const text = JSON.stringify(value, null, 2);
  return text === undefined ? text : text.replace(/\n/g, `\n${indent}`);
};

/**
 * Recursively converts a Style Dictionary / DTCG token tree into a tree whose
 * leaves are `Leaf` instances, ready for `serializeWithDocs`. Plain token
 * objects (those with a `value` or `$value` key) become leaves; everything
 * else is recursed into.
 *
 * @param {unknown} token
 * @returns {unknown}
 */
export const jsonToNestedValue = token => {
  if (!token || typeof token !== "object") return token;
  if ("value" in token || "$value" in token)
    return new Leaf({
      value: token.value ?? token.$value,
      description: tokenDescription(token),
    });
  const nextObj = {};
  for (const [prop, value] of Object.entries(token)) {
    nextObj[prop] = jsonToNestedValue(value);
  }
  return nextObj;
};

/**
 * Serializes a tree of plain objects whose leaves are `Leaf` instances or
 * JSON values. Layout matches `JSON.stringify(tree, null, 2)`; keys whose
 * value is `undefined` or a function are dropped, as JSON.stringify does.
 *
 * @param {unknown} node
 * @param {string} [indent]
 * @returns {string}
 */
export const serializeWithDocs = (node, indent = "") => {
  if (node instanceof Leaf) {
    return node.raw !== undefined ? node.raw : json(node.value, indent);
  }
  if (node === null || typeof node !== "object" || Array.isArray(node)) {
    return json(node, indent);
  }
  const inner = indent + INDENT;
  const entries = [];
  for (const [key, value] of Object.entries(node)) {
    const text = serializeWithDocs(value, inner);
    if (text === undefined) continue;
    const doc =
      value instanceof Leaf && value.description
        ? renderJsDoc(value.description, inner)
        : "";
    entries.push(`${doc}${inner}${JSON.stringify(key)}: ${text}`);
  }
  if (entries.length === 0) return "{}";
  return `{\n${entries.join(",\n")}\n${indent}}`;
};
