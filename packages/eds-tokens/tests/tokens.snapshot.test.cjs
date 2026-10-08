/**
 * Snapshot tests for design tokens
 *
 * These tests ensure that token values don't change accidentally.
 * If tokens need to be updated intentionally, run: pnpm test:update
 */

/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

const fs = require("fs");
const path = require("path");

describe("Token Snapshots", () => {
  test("low-density tokens.json matches snapshot", () => {
    const tokensPath = path.join(__dirname, "../dist/low-density/tokens.json");
    const tokens = JSON.parse(fs.readFileSync(tokensPath, "utf-8"));
    expect(tokens).toMatchSnapshot();
  });

  test("high-density tokens.json matches snapshot", () => {
    const tokensPath = path.join(__dirname, "../dist/high-density/tokens.json");
    const tokens = JSON.parse(fs.readFileSync(tokensPath, "utf-8"));
    expect(tokens).toMatchSnapshot();
  });

  test("primitive-tokens-metadata matches snapshot", () => {
    const metadataPath = path.join(
      __dirname,
      "../dist/primitive-tokens-metadata.json"
    );
    const metadata = JSON.parse(fs.readFileSync(metadataPath, "utf-8"));
    expect(metadata).toMatchSnapshot();
  });

  test("semantic-tokens-metadata matches snapshot", () => {
    const metadataPath = path.join(
      __dirname,
      "../dist/semantic-tokens-metadata.json"
    );
    const metadata = JSON.parse(fs.readFileSync(metadataPath, "utf-8"));
    expect(metadata).toMatchSnapshot();
  });

  test("CSS tokens match snapshot (low-density)", () => {
    const cssPath = path.join(__dirname, "../dist/low-density/tokens.css");
    const css = fs.readFileSync(cssPath, "utf-8");
    expect(css).toMatchSnapshot();
  });

  test("CSS tokens match snapshot (high-density)", () => {
    const cssPath = path.join(__dirname, "../dist/high-density/tokens.css");
    const css = fs.readFileSync(cssPath, "utf-8");
    expect(css).toMatchSnapshot();
  });

  test("CSS scoped tokens match snapshot (low-density)", () => {
    const cssPath = path.join(
      __dirname,
      "../dist/low-density/tokens.scoped.css"
    );
    const css = fs.readFileSync(cssPath, "utf-8");
    expect(css).toMatchSnapshot();
  });

  test("CSS scoped tokens match snapshot (high-density)", () => {
    const cssPath = path.join(
      __dirname,
      "../dist/high-density/tokens.scoped.css"
    );
    const css = fs.readFileSync(cssPath, "utf-8");
    expect(css).toMatchSnapshot();
  });
});

const FLAVORS = [
  "low-density",
  "high-density",
];

/**
 * @param {string} flavor
 * @param {string} file
 * @returns {string}
 */
const read = (flavor, file) =>
  fs.readFileSync(path.join(__dirname, `../dist/${flavor}/${file}`), "utf-8");

/**
 * Every `$name: <value>` flat declaration in an emitted `tokens.scss`.
 *
 * @param {string} scss
 * @returns {{ name: string, value: string }[]}
 */
const flatDeclarations = scss =>
  [...scss.matchAll(/^\$([\w-]+):\s*(.+?);/gm)].map(m => ({
    name: String(m[1]),
    value: String(m[2]),
  }));

/**
 * Leaf key paths of the emitted `$tokens: ( ... );` map.
 *
 * The map is machine-generated with one key per line, so a line-oriented walk
 * is enough: `'key': (` opens a group, `'key': $var` is a leaf, `)` closes.
 *
 * @param {string} scss
 * @returns {string[]}
 */
const mapLeafPaths = scss => {
  /** @type {string[]} */
  const paths = [];
  /** @type {string[]} */
  const stack = [];

  const start = scss.indexOf("\n$tokens: (");
  if (start === -1) return paths;

  for (const line of scss.slice(start).split("\n")) {
    const group = line.match(/^\s*'(.+?)':\s*\($/);
    if (group) {
      stack.push(String(group[1]));
      continue;
    }
    const leaf = line.match(/^\s*'(.+?)':\s*\$([\w-]+),?$/);
    if (leaf) {
      paths.push([...stack, String(leaf[1])].join("."));
      continue;
    }
    if (/^\s*\),?$/.test(line)) stack.pop();
  }
  return paths;
};

/**
 * Leaf key paths of a nested `tokens.json`, in document order.
 *
 * @param {unknown} node
 * @param {string[]} prefix
 * @returns {string[]}
 */
const jsonLeafPaths = (node, prefix = []) => {
  if (node === null || typeof node !== "object") return [prefix.join(".")];
  const group = /** @type {Record<string, unknown>} */ (node);
  return Object.keys(group).flatMap(key =>
    jsonLeafPaths(group[key], [...prefix, key])
  );
};

describe.each(FLAVORS)("Sass token map (%s)", flavor => {
  test("tokens.scss matches snapshot", () => {
    expect(read(flavor, "tokens.scss")).toMatchSnapshot();
  });

  test("carries both halves: flat !default declarations and a $tokens map", () => {
    const scss = read(flavor, "tokens.scss");
    expect(scss).toMatch(/^\$[\w-]+:.*!default;$/m);
    expect(scss).toContain("\n$tokens: (");
  });

  test("every custom property it references is declared in tokens.css", () => {
    const scss = read(flavor, "tokens.scss");
    const declared = new Set(
      [...read(flavor, "tokens.css").matchAll(/^\s*--([\w-]+):/gm)].map(
        m => m[1]
      )
    );
    const referenced = [
      ...new Set([...scss.matchAll(/var\(--([\w-]+)/g)].map(m => m[1])),
    ];

    expect(referenced.length).toBeGreaterThan(0);
    expect(referenced.filter(name => !declared.has(name))).toEqual([]);
  });

  test("every declaration references its own custom property, with a fallback", () => {
    // Guards the regression that a `value` transform would reintroduce: Style
    // Dictionary resolves references by substituting the referenced token's
    // transformed value, so an aliased token would silently point at its
    // primitive's density-invariant custom property.
    const wrong = flatDeclarations(read(flavor, "tokens.scss")).filter(
      ({ name, value }) => !value.startsWith(`var(--${name}, `)
    );
    expect(wrong).toEqual([]);
  });

  test("map nesting mirrors tokens.json exactly", () => {
    const mapPaths = mapLeafPaths(read(flavor, "tokens.scss"));
    const jsonPaths = jsonLeafPaths(
      /** @type {unknown} */ (JSON.parse(read(flavor, "tokens.json")))
    );

    expect(mapPaths.length).toBeGreaterThan(0);
    expect(mapPaths.sort()).toEqual(jsonPaths.sort());
  });
});

test("every flavor's tokens.scss is an explicit package export", () => {
  // Pinned deliberately rather than left to the `./<flavor>/*` wildcard, so the
  // Sass surface is discoverable and survives a future wildcard tightening.
  const pkg = /** @type {{ exports: Record<string, unknown> }} */ (
    JSON.parse(
      fs.readFileSync(path.join(__dirname, "../package.json"), "utf-8")
    )
  );

  for (const flavor of FLAVORS) {
    expect(pkg.exports[`./${flavor}/tokens.scss`]).toBe(
      `./dist/${flavor}/tokens.scss`
    );
  }
});

test("each flavor's fallbacks carry that flavor's own values", () => {
  expect(read("low-density", "tokens.scss")).not.toEqual(
    read("high-density", "tokens.scss")
  );
});
