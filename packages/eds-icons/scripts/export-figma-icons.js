// REST transport for `/update-icons-figma` steps 2-9: exports the `Icons` page
// as SVG without the Figma MCP. Usage, exit codes and the published-only caveat
// are in .claude/skills/update-icons-figma/SKILL.md ("REST transport").
// FIGMA_TOKEN goes to api.figma.com only; presigned render URLs are fetched
// without it.

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import parseArgs from "minimist";
import { optimize } from "svgo";

const DEFAULT_FILE_KEY = "tmuazxH8nPr25cgLhDttjM";
const PAGE = "Icons";
const RENDER_BATCH = 100;
const DOWNLOAD_CONCURRENCY = 8;

const die = (code, message) => {
  console.error(`export-figma-icons: ${message}`);
  process.exit(code);
};

const { out, "file-key": fileKeyArg } = parseArgs(process.argv.slice(2), {
  string: ["out", "file-key"],
});
const fileKey = fileKeyArg || DEFAULT_FILE_KEY;
const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../.."
);

if (!out || !path.isAbsolute(out)) {
  die(1, "pass --out <absolute directory outside the repository>");
}
const outDir = path.resolve(out);
if (outDir === repoRoot || outDir.startsWith(repoRoot + path.sep)) {
  die(1, "--out is inside the repository; export to a scratch directory");
}
if (fs.existsSync(outDir) && fs.readdirSync(outDir).length > 0) {
  die(1, `${outDir} is not empty; a stale file there would become an icon`);
}

const token = process.env.FIGMA_TOKEN;
if (!token) die(1, "FIGMA_TOKEN is not set");

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const figma = async endpoint => {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://api.figma.com/v1/${endpoint}`, {
      headers: { "X-Figma-Token": token },
    });
    if (res.status === 429 && attempt <= 5) {
      const wait = Number(res.headers.get("retry-after") || 30);
      console.error(`rate limited by Figma, retrying in ${wait}s`);
      await sleep(wait * 1000);
      continue;
    }
    const body = await res.text();
    if (!res.ok) {
      die(
        2,
        `GET ${endpoint.split("?")[0]} answered ${res.status}: ${body.slice(0, 200)}`
      );
    }
    return JSON.parse(body);
  }
};

// Steps 2-3: the published components on the Icons page only.
const { meta } = await figma(`files/${fileKey}/components`);
const onPage = (meta?.components || []).filter(
  c => c.containing_frame?.pageName === PAGE
);
if (onPage.length === 0) {
  die(3, `no published components on a page named "${PAGE}" in ${fileKey}`);
}

// Step 4: base names, in the skill's order.
const icons = onPage
  .filter(c => c.name.includes("Icon"))
  .map(c => ({
    name: c.name,
    nodeId: c.node_id,
    baseName: c.name
      .split("/")
      .pop()
      .replace(/^Icon([^a-z])/, "$1")
      .trim(),
  }))
  .filter(icon => !icon.baseName.startsWith("."));

// Step 5: a duplicate base name silently drops an icon downstream.
const byName = new Map();
for (const icon of icons) {
  byName.set(icon.baseName, [...(byName.get(icon.baseName) || []), icon]);
}
const dupes = [...byName.values()].filter(group => group.length > 1);
if (dupes.length > 0) {
  for (const group of dupes) {
    const members = group.map(i => `${i.name} (${i.nodeId})`).join(", ");
    console.error(`duplicate "${group[0].baseName}": ${members}`);
  }
  die(4, `${dupes.length} duplicate base name(s); nothing was exported`);
}

// Step 7: render SVG with the plugin's exportAsync defaults, in batches.
const urls = new Map();
for (let i = 0; i < icons.length; i += RENDER_BATCH) {
  const ids = icons
    .slice(i, i + RENDER_BATCH)
    .map(icon => icon.nodeId)
    .join(",");
  const res = await figma(
    `images/${fileKey}?ids=${encodeURIComponent(ids)}&format=svg` +
      "&svg_include_id=false&svg_outline_text=true&svg_simplify_stroke=true"
  );
  if (res.err) die(2, `render failed: ${res.err}`);
  for (const [id, url] of Object.entries(res.images || {})) {
    if (url) urls.set(id, url);
  }
}
const unrendered = icons.filter(icon => !urls.has(icon.nodeId));
if (unrendered.length > 0) {
  die(5, `no render for ${unrendered.map(i => i.name).join(", ")}`);
}

// Steps 8-9: download, SVGO default preset (NOT the repo config), LF endings.
// Everything stays in memory until the whole set has succeeded.
const results = new Map();
let next = 0;
const worker = async () => {
  while (next < icons.length) {
    const icon = icons[next++];
    let svg;
    for (let attempt = 1; attempt <= 3 && svg === undefined; attempt++) {
      const res = await fetch(urls.get(icon.nodeId));
      if (res.ok) svg = await res.text();
      else if (attempt === 3) {
        die(6, `download of ${icon.name} answered ${res.status}`);
      } else await sleep(1000 * attempt);
    }
    const { data } = optimize(svg, { multipass: true });
    results.set(icon.baseName, data.replace(/\r\n/g, "\n"));
  }
};
await Promise.all(Array.from({ length: DOWNLOAD_CONCURRENCY }, worker));

// Step 10's completeness gate, before anything is written.
if (results.size !== icons.length) {
  die(7, `optimized ${results.size} of ${icons.length} icons`);
}
fs.mkdirSync(outDir, { recursive: true });
for (const [baseName, data] of results) {
  fs.writeFileSync(path.join(outDir, `${baseName}.svg`), data);
}
const written = fs.readdirSync(outDir).filter(f => f.endsWith(".svg")).length;
if (written !== icons.length) {
  die(7, `wrote ${written} SVGs for ${icons.length} icons`);
}

console.log(`OK exported=${written} out=${outDir}`);
