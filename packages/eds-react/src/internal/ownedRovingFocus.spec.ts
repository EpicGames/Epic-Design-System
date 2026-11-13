import fs from "fs";
import path from "path";

// These `next/` components own their roving focus. A Radix roving primitive
// creeping back in would reintroduce the late-mount entry-focus bug, so the
// imports are locked here.
const FORBIDDEN = [
  "@radix-ui/react-tabs",
  "@radix-ui/react-toggle-group",
  "@radix-ui/react-roving-focus",
];

const NEXT = path.join(__dirname, "..", "next");

const sources = ["Tabs", "Tab", "SegmentedControl"].flatMap(dir =>
  fs
    .readdirSync(path.join(NEXT, dir))
    .filter(file => /\.tsx?$/.test(file) && !/\.(spec|stories)\./.test(file))
    .map(file => path.join(NEXT, dir, file))
);

describe("owned roving focus", () => {
  it.each(sources.map(file => [path.relative(NEXT, file), file]))(
    "%s imports no Radix roving-focus primitive",
    (_name, file) => {
      const source = fs.readFileSync(file, "utf8");
      for (const pkg of FORBIDDEN) expect(source).not.toContain(`"${pkg}"`);
    }
  );
});
