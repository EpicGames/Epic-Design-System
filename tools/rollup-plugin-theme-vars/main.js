import path from "node:path";
import { readFileSync } from "node:fs";
import { flatten } from "flat";
import { extractDeclaration } from "./extractDeclaration.js";
import { evaluateDeclaration } from "./evaluateDeclaration.js";

/** @typedef {Record<string,string>} FlatTheme */

/** @param {string} code */
const parseThemeVars = code => {
  // Raw declaration string is re-emitted verbatim into the JS/CJS chunks below.
  const rawVars = extractDeclaration(code, "themeVars");

  if (!rawVars) return null;

  // Evaluate the declaration as data via the TS AST: no eval/vm.
  const parsedVars = evaluateDeclaration(code, "themeVars");

  /** @type {FlatTheme} */
  const flatVars = flatten(parsedVars, { delimiter: "-" });

  return { raw: rawVars, flat: flatVars };
};

/** @param {FlatTheme} themeVars */
const formatScssOutput = themeVars =>
  Object.entries(themeVars).reduce(
    (acc, [key, cssVar]) => acc + `$${key}: ${cssVar};\n`,
    ""
  );

const createThemeVars = ({
  inputFileName = "theme/themeVars.styles.js",
  inputTypesFilename = "theme/themeVars.css.d.ts",
  outputScssFileName = "theme-vars/theme-vars.scss",
  outputJsFileName = "theme-vars/theme-vars.js",
  outputCjsFileName = "theme-vars/theme-vars.cjs",
  outputTypesFileName = "theme-vars/theme-vars.d.ts",
} = {}) => {
  return {
    name: "theme-vars",

    renderChunk(code, chunkInfo) {
      const posixFileName = chunkInfo.fileName.replaceAll(
        path.sep,
        path.posix.sep
      );
      if (posixFileName.includes(inputFileName)) {
        const themeVars = parseThemeVars(code);

        if (themeVars) {
          const scssMixins = readFileSync(
            path.resolve(import.meta.dirname, "./utils/mixins.scss"),
            "utf-8"
          );
          this.emitFile({
            type: "asset",
            fileName: outputScssFileName,
            source: `${formatScssOutput(themeVars.flat)}\n${scssMixins}`,
          });

          // Chunks cannot be emitted during the `generateBundle` hook
          this.emitFile({
            type: "prebuilt-chunk",
            fileName: outputJsFileName,
            code: `export ${themeVars.raw}\n`,
          });

          this.emitFile({
            type: "prebuilt-chunk",
            fileName: outputCjsFileName,
            code: `${themeVars.raw}\nmodule.exports.themeVars = themeVars;\n`,
          });
        }
      }

      return { code };
    },
    generateBundle(_, bundle) {
      // TS definitions are assets, which are not available during the `renderChunk` hook
      const themeTypeAsset = bundle[inputTypesFilename];

      if (!themeTypeAsset) return;
      const typeDeclaration = extractDeclaration(
        themeTypeAsset.source,
        "themeVars"
      );

      if (!typeDeclaration) return;
      // Re-export rather than copy the declaration: its type names the
      // contract types declared beside it, which carry the token JSDoc.
      const typesModule = path.posix
        .relative(
          path.posix.dirname(outputTypesFileName),
          inputTypesFilename.replace(/\.d\.ts$/, "")
        )
        .replace(/^(?!\.)/, "./");
      this.emitFile({
        type: "asset",
        fileName: outputTypesFileName,
        source: `export { themeVars } from "${typesModule}";\n`,
      });
    },
  };
};

export default createThemeVars;
