import path from "node:path";
import { flatten } from "flat";
import { evaluateDeclaration } from "rollup-plugin-theme-vars/evaluateDeclaration.js";

/**
 * @param {string} variableName
 * @param {string} code
 */
const parseClasses = (code, variableName) => {
  // Evaluate the declaration as data via the TS AST — no eval/vm.
  const parsed = evaluateDeclaration(code, variableName);

  if (!parsed) return null;

  /** @type {Record<string, string>} */
  const flat = flatten(parsed, { delimiter: "-" });

  return flat;
};

/** @param {Record<string, string>} classes */
const formatScssOutput = classes =>
  Object.entries(classes).reduce(
    (acc, [key, value]) => acc + `$${key}: ${value};\n`,
    ""
  );

/**
 * Rollup plugin that generates SCSS files from component class exports.
 *
 * @param {Array<{
 *   inputFileName: string;
 *   variableName: string;
 *   outputScssFileName: string;
 * }>} configs
 */
const componentClasses = configs => {
  return {
    name: "component-classes",

    renderChunk(code, chunkInfo) {
      const posixFileName = chunkInfo.fileName.replaceAll(
        path.sep,
        path.posix.sep
      );

      for (const {
        inputFileName,
        variableName,
        outputScssFileName,
      } of configs) {
        if (posixFileName.includes(inputFileName)) {
          const classes = parseClasses(code, variableName);

          if (classes) {
            this.emitFile({
              type: "asset",
              fileName: outputScssFileName,
              source: formatScssOutput(classes),
            });
          }
        }
      }

      return { code };
    },
  };
};

export default componentClasses;
