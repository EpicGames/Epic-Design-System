#!/usr/bin/env node
/**
 * Script to generate language pack files for all Prism languages
 * from react-syntax-highlighter.
 **/

import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUTPUT_DIR = path.resolve(__dirname, "../src/CodeSnippet/languages");

// Find react-syntax-highlighter prism directory using pnpm
/** @type {string} */
let PRISM_LANGUAGES_PATH;
try {
  const pnpmRoot = execSync("pnpm root", { encoding: "utf-8" }).trim();
  PRISM_LANGUAGES_PATH = path.resolve(
    pnpmRoot,
    "react-syntax-highlighter/dist/esm/languages/prism"
  );
} catch {
  // Fallback to regular node_modules
  PRISM_LANGUAGES_PATH = path.resolve(
    __dirname,
    "../../../node_modules/react-syntax-highlighter/dist/esm/languages/prism"
  );
}

if (!fs.existsSync(PRISM_LANGUAGES_PATH)) {
  console.error(
    "Could not find react-syntax-highlighter prism languages directory!"
  );
  console.error(`Tried: ${PRISM_LANGUAGES_PATH}`);
  process.exit(1);
}

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Read all language files from react-syntax-highlighter
const languageFiles = fs
  .readdirSync(PRISM_LANGUAGES_PATH)
  .filter(file => file.endsWith(".js") && file !== "index.js")
  .map(file => file.replace(".js", ""));

// Special cases where file name should differ from language name
/** @type {Record<string, string>} */
const nameOverrides = {
  markup: "html",
};

// Generate individual language files (only if they don't exist)
let newFilesCount = 0;
let existingFilesCount = 0;

languageFiles.forEach(langFile => {
  const fileName = `${nameOverrides[langFile] || langFile}.ts`;
  const filePath = path.join(OUTPUT_DIR, fileName);

  // Skip if file already exists
  if (fs.existsSync(filePath)) {
    existingFilesCount++;
    return;
  }

  const content = `// @ts-ignore - May not have type declarations
import raw from "react-syntax-highlighter/dist/esm/languages/prism/${langFile}.js";
import { type CodeSnippetLanguagePack } from "./types";

const languagePack = raw as CodeSnippetLanguagePack;

export default languagePack;
`;

  fs.writeFileSync(filePath, content, "utf-8");
  newFilesCount++;
});

console.log(
  `\n✅ ${newFilesCount} new language files created, ${existingFilesCount} already existed`
);
