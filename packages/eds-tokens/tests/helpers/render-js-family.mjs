// Renders every flavor's JS-family outputs (tokens.js, tokens.mjs,
// tokens.d.ts) in memory with the formatters as they were before token
// descriptions were emitted: plain `JSON.stringify(value, null, 2)` and no
// shared serializer. A test compares the built files, once their JSDoc is
// stripped, against this independent baseline, so it proves the JSDoc
// serializer reproduces the previous output byte for byte rather than
// comparing the serializer with itself. Prints `{ "<flavor dir>/<file>": output }`.
import path from "node:path";
import { fileURLToPath } from "node:url";
import StyleDictionary from "style-dictionary";
import { fileHeader } from "style-dictionary/utils";
import jsonTransformGroup from "../../config/transformGroups/custom/json.js";

const packageRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.."
);
process.chdir(packageRoot);
const { default: config } = await import("../../config/config.js");

// `??` keeps falsy values such as 0 and "" (the formatters' falsy-value fix);
// otherwise these behave exactly like the pre-description formatters. No token
// in the build has a falsy value, so the baseline is the previous output too.
const nestedValues = token => {
  if (!token || typeof token !== "object") return token;
  if ("value" in token || "$value" in token) return token.value ?? token.$value;
  const nextObj = {};
  for (const [prop, value] of Object.entries(token)) {
    nextObj[prop] = nestedValues(value);
  }
  return nextObj;
};

const prefixed = (dictionary, options = {}) =>
  options.prefix ? { [options.prefix]: dictionary.tokens } : dictionary.tokens;

const jsObject = async ({ dictionary, file, options }) =>
  (await fileHeader({ file })) +
  `const tokens = \n${JSON.stringify(
    nestedValues(prefixed(dictionary, options)),
    null,
    2
  )}\nmodule.exports = tokens;\n`;

const jsObjectEsm = async ({ dictionary, file, options }) =>
  (await fileHeader({ file })) +
  `const tokens = \n${JSON.stringify(
    nestedValues(prefixed(dictionary, options)),
    null,
    2
  )}\nexport default tokens;\nexport { tokens };\n`;

const tsTypes = ({ dictionary, options = {} }) => {
  const { moduleName = `tokens` } = options;
  const treeWalker = obj => {
    if (Object.prototype.hasOwnProperty.call(obj, "$value"))
      return "DesignToken";
    const type = Object.create(null);
    for (const k of Object.keys(obj)) {
      if (typeof obj[k] === "object") type[k] = treeWalker(obj[k]);
    }
    return type;
  };
  const output = `
declare const ${moduleName}: ${JSON.stringify(
    treeWalker(dictionary.tokens),
    null,
    2
  )}

export type Tokens = typeof ${moduleName};
export { ${moduleName} };
export default ${moduleName};`;
  return output.replace(/"DesignToken"/g, "string") + "\n";
};

const out = {};
for (const flavor of Object.values(config.configs)) {
  const platforms = {};
  for (const name of ["js", "jsEsm", "ts"]) {
    platforms[name] = flavor.platforms[name];
  }
  const sd = new StyleDictionary({
    ...flavor,
    platforms,
    log: { verbosity: "silent" },
  });
  sd.registerTransformGroup(jsonTransformGroup);
  sd.registerFormat({ name: "jsObject", format: jsObject });
  sd.registerFormat({ name: "jsObjectEsm", format: jsObjectEsm });
  sd.registerFormat({ name: "tsTypes", format: tsTypes });
  for (const name of Object.keys(platforms)) {
    const { buildPath } = platforms[name];
    for (const { output, destination } of await sd.formatPlatform(name)) {
      const dir = path.basename(buildPath);
      out[`${dir}/${path.basename(destination)}`] = output;
    }
  }
}
process.stdout.write(JSON.stringify(out));
