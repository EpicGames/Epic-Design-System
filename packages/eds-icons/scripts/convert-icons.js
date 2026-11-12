import fs from "fs";
import path from "path";
import { optimize } from "svgo";
import svgson from "svgson";
import parseArgs from "minimist";
import { rimraf } from "rimraf";
// Same config the `build:svgo` package script passes to the SVGO CLI.
import svgoConfig from "../configs/icons/scripts/svgo.config.js";

// Acquire in and out folders from node process arguments.
// CLI flags take precedence; ICONS_SRC / ICONS_DEST env vars are a
// cross-platform fallback used by the unified `update-icons` root script.
const { src, dest } = parseArgs(process.argv.slice(2));

// Define config
const Config = {
  sourceFolder: src || process.env.ICONS_SRC || "./icons-svg",
  destFolder: dest || process.env.ICONS_DEST || "./assets",
};

const matchFilePattern = /\.svg$/;
const getAssetName = filename => filename.replace(matchFilePattern, "");

const convertFilename = filename => {
  // To kebab case
  let newFilename = getAssetName(filename)
    .replace(/\s+/g, "-")
    .toLocaleLowerCase();

  // Prevent leading numbers
  if (newFilename.match(/^[0-9]/)) newFilename = "_" + newFilename;

  return `${newFilename}.svg`;
};

const metadataFromFilename = filename => ({
  name: getAssetName(filename),
  filename: convertFilename(filename),
});

const setViewBox = node => {
  node.attributes.viewBox = "0 0 24 24";
  return node;
};

// Do not use camelcase for the svgs, having e.g clipRule instead of clip-rule busts the icon.
const loadSvg = filename => svgson.parseSync(fs.readFileSync(filename, "utf8"));

const getAssetFiles = folder => {
  const fullFolderName = path.resolve(path.join(folder));
  console.log(`Loading SVG files...`);

  if (!fs.existsSync(fullFolderName)) {
    console.log(`${fullFolderName} does not exist.`);
    return [];
  }

  let foundAssets = [];

  const files = fs.readdirSync(fullFolderName, { withFileTypes: true });
  files.forEach(file => {
    const fullName = `${fullFolderName}/${file.name}`;
    if (file.isDirectory()) {
      foundAssets = [...foundAssets, ...getAssetFiles(fullName)];
    }

    if (
      file.isFile() &&
      path.extname(file.name).toLocaleLowerCase() == ".svg"
    ) {
      const svg = loadSvg(fullName);
      foundAssets.push({
        convertedName: convertFilename(file.name),
        asset: svg,
        originalFilename: file.name,
        metadata: metadataFromFilename(file.name),
      });
    }
  });

  return foundAssets;
};

const main = () => {
  // Gather source SVGs BEFORE touching the destination so a missing or empty
  // source folder cannot destroy the existing icon set. This guard is what lets
  // the unified `update-icons` (step A && step B) chain fail-fast and skip
  // step B instead of regenerating an empty barrel.
  const files = getAssetFiles(Config.sourceFolder);
  if (files.length === 0) {
    console.error(
      `No SVG files found in "${path.resolve(Config.sourceFolder)}". ` +
        `Set the source via --src <folder> or the ICONS_SRC env var. ` +
        `Aborting without modifying ${path.resolve(Config.destFolder)}.`
    );
    process.exit(1);
  }

  const rootpath = path.resolve(Config.destFolder);

  // Convert and optimize entirely in memory BEFORE touching the destination.
  // SVGO runs through its Node API rather than a spawned `svgo` binary: on
  // Windows the pnpm shim is `svgo.CMD`, which Node >= 20 refuses to spawn
  // without shell:true (`spawnSync svgo ENOENT`). Doing it in memory also
  // means an optimization failure aborts before anything is deleted.
  process.stdout.write(
    `${files.length} files found. Converting and optimizing...`
  );
  let outputs;
  try {
    outputs = files.map(file => {
      const node = setViewBox(file.asset);
      const { data } = optimize(svgson.stringify(node), {
        path: path.join(rootpath, file.convertedName),
        ...svgoConfig,
      });
      return { filename: file.convertedName, data };
    });
  } catch (error) {
    console.error(
      `\nSVG conversion/optimization failed: ${error.message}\n` +
        `Aborting before modifying ${rootpath}; the existing icon set is untouched.`
    );
    process.exit(1);
  }
  console.log("Done.");

  // Delete old icons only after every replacement has been produced
  let written = 0;
  try {
    fs.mkdirSync(Config.destFolder, { recursive: true });
    rimraf.sync(path.join(Config.destFolder, "*.svg"), { glob: true });

    outputs.forEach(({ filename, data }) => {
      fs.writeFileSync(path.join(rootpath, filename), data);
      written += 1;
    });
    console.log(`${outputs.length} icons converted.`);

    process.stdout.write(`Writing metadata...`);
    const metadata = files.map(({ metadata }) => metadata);
    fs.writeFileSync(
      `${rootpath}/metadata.json`,
      JSON.stringify(metadata, null, 2)
    );
  } catch (error) {
    console.error(
      `\nFailed while writing to ${rootpath}: ${error.message}\n` +
        `The previous icons were already deleted; ${written} of ${outputs.length} ` +
        `optimized SVGs were written and metadata.json was NOT written. ` +
        `Re-run the conversion to restore a complete icon set.`
    );
    process.exit(1);
  }

  console.log("Done.");
};

main();
