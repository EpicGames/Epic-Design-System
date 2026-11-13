import path from "node:path";
import { readFileSync } from "node:fs";
import { globSync } from "glob";

export const BASE_INPUT_IGNORE = [
  "**/__tests__/**",
  "**/*.figma.*",
  "**/*.spec.*",
  "**/*.test.*",
  "**/*.testUtils.*",
  "**/*.stories.*",
  "**/*[Ss]tor{y,ies}*",
  "**/test-data.*",
];

export const BASE_TS_EXCLUDE = [
  "**/*.stories.*",
  "**/*.figma.*",
  "**/*.test.*",
  "**/*.testUtils.*",
  "**/*[Ss]tor{y,ies}*",
  "**/test-data.*",
];

/**
 * Read the package version from the current working directory
 * and return it without dots (for use in CSS identifiers).
 */
export function getVersionPrefix(label) {
  try {
    const { version } = JSON.parse(
      readFileSync(path.resolve("package.json"), "utf8")
    );
    console.log(`${label} version:`, version);
    return version.replaceAll(".", "");
  } catch (err) {
    console.error(`Failed to get ${label} version:`, err);
    process.exit(1);
  }
}

/**
 * Build a rollup input map from src/**\/*.{ts,tsx}, excluding
 * BASE_INPUT_IGNORE plus any extra patterns.
 */
export function buildInput(extraIgnore = []) {
  return Object.fromEntries(
    globSync("src/**/*.{ts,tsx}", {
      ignore: [...BASE_INPUT_IGNORE, ...extraIgnore],
    }).map(file => [
      path.relative(
        "src",
        file.slice(0, file.length - path.extname(file).length)
      ),
      path.resolve(file),
    ])
  );
}

/** Standard rollup output config shared across EDS packages. */
export const baseOutput = {
  dir: "dist",
  hoistTransitiveImports: false,
  preserveModules: true,
  sourcemap: false,
  assetFileNames: ({ names }) =>
    names[0]
      ?.replace(/^src\//, "")
      .replace(/\.css.ts.vanilla\.css$/, ".styles.css") ?? "",
  entryFileNames: ({ name }) => `${name.replace(/\.css$/, ".styles")}.js`,
};

/** Suppress "use client" directive warnings from rollup. */
export function suppressUseClientWarning(warning, warn) {
  const warningLine = warning.frame?.split("\n")[warning.loc?.line - 1];
  const isUseClientWarning =
    warning.code === "MODULE_LEVEL_DIRECTIVE" &&
    warningLine?.match(/"use client"/);

  if (isUseClientWarning) return;

  warn(warning);
}

/** Standard external config: exclude node_modules and tslib. */
export const baseExternal = [/node_modules/, "tslib"];
