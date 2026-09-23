import fs from "fs";
import { globSync } from "glob";

const outputDir = "dist/";
const metadataPath = "assets/metadata.json";
// `posix: true` keeps the forward slashes the replacements below assume; without
// it glob returns native separators on Windows, so `assets\icon.svg` keeps its
// prefix and the copy targets a `dist/assets/` that was never created.
const icons = globSync("assets/**/*.svg", { posix: true });

if (icons.length > 0) {
  fs.mkdirSync(outputDir, { recursive: true });

  if (fs.existsSync(metadataPath))
    fs.copyFileSync(metadataPath, `${outputDir}/metadata.json`);

  for (const icon of icons) {
    const iconName = icon
      .replace("assets/", "")
      .replace(".svg", "")
      .replace("/", "-");
    fs.copyFileSync(icon, outputDir + iconName + ".svg");
  }
}
