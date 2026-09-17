import { fileURLToPath } from "url";
import { dirname } from "path";
import StyleDictionary from "style-dictionary";
import fs from "fs-extra";
import _ from "lodash";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const config = await import("./config.js").then(m => m.default);

console.log(`Build started...`);
console.log(`\n==============================================`);

// before this runs we should clean the directories we are generating files in
// to make sure they are ✨clean✨
Object.keys(config.paths).forEach(path => {
  console.log(`cleaning ${path}...`);
  fs.removeSync(config.paths[path]);
});

// Import all custom transforms, transform groups, and formatters
const jsonTransformGroup = await import(
  "./transformGroups/custom/json.js"
).then(m => m.default);
const xmlTransformGroup = await import("./transformGroups/custom/xml.js").then(
  m => m.default
);
const cppTransformGroup = await import("./transformGroups/custom/cpp.js").then(
  m => m.default
);
const jsObjectFormatter = await import("./formatters/jsObject.js").then(
  m => m.default
);
const jsObjectEsmFormatter = await import("./formatters/jsObjectEsm.js").then(
  m => m.default
);
const tsTypesFormatter = await import("./formatters/tsTypes.js").then(
  m => m.default
);
const cssScopedVariablesFormatter = await import(
  "./formatters/cssScopedVariables.js"
).then(m => m.default);
const scssMapDeepFormatter = await import("./formatters/scssMapDeep.js").then(
  m => m.default
);

// APPLY THE CONFIGURATION
// In v4, we need to create instances and register on each instance
Object.keys(config.configs).forEach(platform => {
  const sd = new StyleDictionary(config.configs[platform]);

  // REGISTER THE CUSTOM TRANSFORM GROUPS
  sd.registerTransformGroup(jsonTransformGroup);
  sd.registerTransformGroup(xmlTransformGroup);
  sd.registerTransformGroup(cppTransformGroup);

  // REGISTER CUSTOM FORMATS
  sd.registerFormat({
    name: "custom/format/xml",
    format: _.template(fs.readFileSync(__dirname + "/templates/xml.template")),
  });

  sd.registerFormat({
    name: "custom/format/cpp",
    format: _.template(fs.readFileSync(__dirname + "/templates/cpp.template")),
  });
  sd.registerFormat({
    name: "jsObject",
    format: jsObjectFormatter,
  });

  sd.registerFormat({
    name: "jsObjectEsm",
    format: jsObjectEsmFormatter,
  });

  sd.registerFormat({
    name: "tsTypes",
    format: tsTypesFormatter,
  });

  sd.registerFormat({
    name: "css/scoped-variables",
    format: cssScopedVariablesFormatter,
  });

  sd.registerFormat({
    name: "scss/map-deep-with-variables",
    format: scssMapDeepFormatter,
  });

  sd.registerFilter({
    name: "allColorsButPalette",
    filter: function (token) {
      return token.attributes.category === "color" && token.type !== "palette";
    },
  });

  sd.buildAllPlatforms();
});

console.log(`\n==============================================`);
console.log(`\nBuild completed!`);
