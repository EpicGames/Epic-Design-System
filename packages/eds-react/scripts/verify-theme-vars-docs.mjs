#!/usr/bin/env node
/**
 * Verifies, against the BUILT package, that token descriptions reach
 * `themeVars` in editor quick info.
 *
 * `@epicgames/eds-tokens` emits each token's description as JSDoc in its
 * `tokens.d.ts`. A consumer-style file importing `themeVars` from
 * `@epicgames/eds-react` (and the base contract from `@epicgames/eds-react/theme-vars`) must see
 * the same text when hovering the matching `themeVars` property. A source-only
 * check would miss this: declaration emit can inline the contract type and
 * drop every comment.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const packageRoot = fileURLToPath(new URL("..", import.meta.url));
const require = createRequire(join(packageRoot, "package.json"));

/**
 * Subtrees `themeVars` reshapes for backwards compatibility (see
 * `src/theme/adaptInverse.ts` and `src/theme/adaptTransparentPalette.ts`), so
 * their token paths do not exist on the contract.
 */
const ADAPTED = ["color.foreground.inverse.", "color.transparent.palette."];

/**
 * Every described leaf of a flavor's `tokens.d.ts`: its key path and the
 * JSDoc text.
 *
 * @param {string} flavor
 * @returns {{ segments: string[], doc: string }[]}
 */
function describedLeaves(flavor) {
  const file = require.resolve(`@epicgames/eds-tokens/${flavor}/tokens.d.ts`);
  const source = ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true
  );
  const leaves = [];
  const walk = (node, segments) => {
    for (const member of node.members) {
      if (!ts.isPropertySignature(member) || !member.type) continue;
      const key = member.name;
      const name =
        ts.isStringLiteral(key) || ts.isIdentifier(key) ? key.text : undefined;
      if (name === undefined) continue;
      const path = [...segments, name];
      if (ts.isTypeLiteralNode(member.type)) {
        walk(member.type, path);
        continue;
      }
      const doc = ts
        .getJSDocCommentsAndTags(member)
        .filter(ts.isJSDoc)
        .map(jsDoc => ts.getTextOfJSDocComment(jsDoc.comment) ?? "")
        .join("\n");
      if (doc) leaves.push({ segments: path, doc });
    }
  };
  ts.forEachChild(source, node => {
    if (!ts.isVariableStatement(node)) return;
    for (const declaration of node.declarationList.declarations) {
      if (declaration.type && ts.isTypeLiteralNode(declaration.type)) {
        walk(declaration.type, []);
      }
    }
  });
  return leaves;
}

const cases = [
  ...describedLeaves("low-density").flatMap(({ segments, doc }) =>
    ADAPTED.some(prefix => `${segments.join(".")}.`.startsWith(prefix))
      ? []
      : [
          { binding: "themeVars", segments, doc },
          { binding: "baseThemeVars", segments, doc },
        ]
  ),
];

// A virtual file inside the package, so `@epicgames/eds-react` resolves to `dist`
// through the package's own `exports` (self-reference), as a consumer's would.
// The language service passes file names with forward slashes on every
// platform, so the fixture is keyed the same way or Windows never finds it.
const fixture = join(packageRoot, "__verify-theme-vars-docs__.ts").replace(
  /\\/g,
  "/"
);
let text =
  'import { themeVars } from "@epicgames/eds-react";\n' +
  'import { themeVars as baseThemeVars } from "@epicgames/eds-react/theme-vars";\n';
const positions = cases.map(({ binding, segments }) => {
  const access = segments.map(s => `[${JSON.stringify(s)}]`).join("");
  const line = `${binding}${access};\n`;
  const last = JSON.stringify(segments[segments.length - 1]);
  const position = text.length + line.lastIndexOf(last) + 1;
  text += line;
  return position;
});

const options = {
  strict: true,
  noEmit: true,
  skipLibCheck: true,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.React,
  types: [],
};
const service = ts.createLanguageService({
  getScriptFileNames: () => [fixture],
  getScriptVersion: () => "1",
  getScriptSnapshot: file => {
    const content = file === fixture ? text : ts.sys.readFile(file);
    return content === undefined
      ? undefined
      : ts.ScriptSnapshot.fromString(content);
  },
  getCurrentDirectory: () => packageRoot,
  getCompilationSettings: () => options,
  getDefaultLibFileName: ts.getDefaultLibFilePath,
  fileExists: file => file === fixture || ts.sys.fileExists(file),
  readFile: file => (file === fixture ? text : ts.sys.readFile(file)),
  directoryExists: dir => ts.sys.directoryExists(dir),
  getDirectories: dir => ts.sys.getDirectories(dir),
  realpath: file => ts.sys.realpath?.(file) ?? file,
});

const failures = service
  .getSemanticDiagnostics(fixture)
  .map(d => ts.flattenDiagnosticMessageText(d.messageText, "\n"));
cases.forEach(({ binding, segments, doc }, index) => {
  const info = service.getQuickInfoAtPosition(fixture, positions[index]);
  const documentation = ts.displayPartsToString(info?.documentation ?? []);
  if (documentation !== doc) {
    failures.push(
      `${binding}.${segments.join(".")}: expected ${JSON.stringify(doc)}, got ${JSON.stringify(documentation)}`
    );
  }
});

if (cases.length === 0) failures.push("No described tokens found.");
if (failures.length > 0) {
  console.error(
    `verify-theme-vars-docs: ${failures.length} problem(s):\n  ${failures.slice(0, 20).join("\n  ")}`
  );
  process.exit(1);
}
console.log(
  `verify-theme-vars-docs: ${cases.length} themeVars description(s) verified against dist.`
);
