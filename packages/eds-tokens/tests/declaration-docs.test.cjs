/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-call -- the fixtures are untyped token JSON and helper output */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");

const FLAVORS = [
  "low-density",
  "high-density",
];
const FILES = ["tokens.js", "tokens.mjs", "tokens.d.ts"];

const dist = (...segments) => path.join(__dirname, "../dist", ...segments);
const read = (...segments) => fs.readFileSync(dist(...segments), "utf8");
/** Removes every indented JSDoc block (the file header is not indented). */
const stripDocs = text => text.replace(/^ +\/\*\*[\s\S]*?\*\/\n/gm, "");

/** @param {string} script */
const runHelper = script =>
  JSON.parse(
    execFileSync(process.execPath, [path.join(__dirname, "helpers", script)], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    })
  );

describe("JSDoc serializer", () => {
  /** @type {Record<string, any>} */
  let cases;
  beforeAll(() => {
    cases = runHelper("with-docs-cases.mjs");
  });

  test("matches JSON.stringify layout when nothing is described", () => {
    expect(cases.plainSerialized).toBe(cases.plainJson);
  });

  test("writes a JSDoc block above described leaves only", () => {
    expect(cases.leavesWith).toBe(
      [
        "{",
        '  "a": {',
        "    /** first */",
        '    "b": 1,',
        '    "c": "two",',
        "    /** list */",
        '    "d": [',
        "      1,",
        "      {",
        '        "e": 2',
        "      }",
        "    ],",
        '    "f": {}',
        "  },",
        '  "h": null',
        "}",
      ].join("\n")
    );
    expect(stripDocs(cases.leavesWith)).toBe(cases.plainJson);
    expect(cases.leavesWith).not.toContain("dropped");
    expect(cases.raw).toBe('{\n  /** d */\n  "x": string\n}');
  });

  test("prefers $description, then description, then comment", () => {
    expect(cases.precedence).toEqual(["dtcg", "d", "c", "c", null, null]);
  });

  test("keeps falsy token values such as 0 and an empty string", () => {
    expect(cases.falsy).toBe(
      [
        "{",
        "  /** zero */",
        '  "zero": 0,',
        '  "empty": "",',
        '  "dtcgZero": 0,',
        '  "dtcgEmpty": "",',
        '  "missing": "dtcg"',
        "}",
      ].join("\n")
    );
  });

  test("escapes a comment terminator", () => {
    expect(cases.terminator).toBe("  /** closes *\\/ early */\n");
  });

  test("renders multi-line descriptions line by line", () => {
    expect(cases.multiline).toBe(
      "  /**\n   * line one\n   * line two\n   *\n   * line four\n   */\n"
    );
  });
});

describe("Token declaration docs", () => {
  /** @type {Record<string, string>} */
  let previous;
  beforeAll(() => {
    previous = runHelper("render-js-family.mjs");
  });

  test.each(FLAVORS.flatMap(flavor => FILES.map(file => [flavor, file])))(
    "%s/%s equals the pre-description JSON.stringify output once JSDoc is stripped",
    (flavor, file) => {
      const expected = previous[`${flavor}/${file}`];
      expect(expected).toBeDefined();
      expect(stripDocs(read(flavor, file))).toBe(expected);
    }
  );

  test.each(FLAVORS)(
    "%s JS and ESM evaluate to the tokens.json values",
    flavor => {
      const json = JSON.parse(read(flavor, "tokens.json"));
      const cjs = { exports: {} };
      vm.runInNewContext(read(flavor, "tokens.js"), {
        module: cjs,
        exports: cjs.exports,
      });
      const esm = read(flavor, "tokens.mjs")
        .replace(/export default tokens;\nexport \{ tokens \};\n$/, "")
        .concat("\nresult = tokens;\n");
      const context = { result: undefined };
      vm.runInNewContext(esm, context);
      const values = node =>
        node && typeof node === "object" && !Array.isArray(node)
          ? "$value" in node || "value" in node
            ? (node.value ?? node.$value)
            : Object.fromEntries(
                Object.entries(node).map(([k, v]) => [k, values(v)])
              )
          : node;
      expect(JSON.parse(JSON.stringify(cjs.exports))).toEqual(values(json));
      expect(JSON.parse(JSON.stringify(context.result))).toEqual(values(json));
    }
  );

  test.each(FLAVORS)("%s carries JSDoc in every JS-family file", flavor => {
    const counts = FILES.map(file =>
      stripDocs(read(flavor, file)) === read(flavor, file) ? 0 : 1
    );
    expect(counts).toEqual([1, 1, 1]);
  });
});

describe("Token descriptions in editor quick info", () => {
  const ts = require("typescript");

  /**
   * @param {string} flavor
   * @param {string[]} segments
   */
  function quickInfo(flavor, segments) {
    // The language service passes file names with forward slashes on every
    // platform, so key the virtual fixture the same way or Windows misses it.
    const fixture = path
      .join(dist(flavor), "__quickinfo__.ts")
      .replace(/\\/g, "/");
    const access = segments.map(s => `[${JSON.stringify(s)}]`).join("");
    const text = `import tokens from "./tokens";\ntokens${access};\n`;
    const files = new Map([[fixture, text]]);
    const options = {
      strict: true,
      noEmit: true,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
    };
    const service = ts.createLanguageService({
      getScriptFileNames: () => [fixture],
      getScriptVersion: () => "1",
      getScriptSnapshot: file => {
        const content = files.get(file) ?? ts.sys.readFile(file);
        return content === undefined
          ? undefined
          : ts.ScriptSnapshot.fromString(content);
      },
      getCurrentDirectory: () => dist(flavor),
      getCompilationSettings: () => options,
      getDefaultLibFileName: ts.getDefaultLibFilePath,
      fileExists: file => files.has(file) || ts.sys.fileExists(file),
      readFile: file => files.get(file) ?? ts.sys.readFile(file),
    });
    const last = JSON.stringify(segments[segments.length - 1]);
    const position = text.lastIndexOf(last) + 1;
    const diagnostics = service.getSemanticDiagnostics(fixture);
    const info = service.getQuickInfoAtPosition(fixture, position);
    return {
      diagnostics: diagnostics.map(d =>
        ts.flattenDiagnosticMessageText(d.messageText, "\n")
      ),
      documentation: ts.displayPartsToString(info?.documentation ?? []),
    };
  }

  /** First described leaf of a source file: its path and description. */
  function firstDescribed(source) {
    const walk = (node, segments) => {
      if (!node || typeof node !== "object") return undefined;
      if ("$value" in node) {
        return typeof node.comment === "string" && node.comment
          ? { segments, comment: node.comment }
          : undefined;
      }
      for (const [key, child] of Object.entries(node)) {
        if (key.startsWith("$")) continue;
        const found = walk(child, [...segments, key]);
        if (found) return found;
      }
      return undefined;
    };
    const json = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../properties", source), "utf8")
    );
    return walk(json, []);
  }

  test.each([
    ["low-density", "semantic/low-density/action.eds.json"],
    ["high-density", "semantic/high-density/action.eds.json"],
  ])("%s surfaces the description of %s", (flavor, source) => {
    const described = firstDescribed(source);
    expect(described).toBeDefined();
    const { diagnostics, documentation } = quickInfo(
      flavor,
      described.segments
    );
    expect(diagnostics).toEqual([]);
    expect(documentation).toBe(described.comment);
  });
});
