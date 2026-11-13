import { readFileSync } from "node:fs";
import { join } from "node:path";
import { themeVarPrefix } from "./themeVarPrefix";
import { themeVars } from "./themeVars.css";

const { version } = JSON.parse(
  readFileSync(join(__dirname, "../../package.json"), "utf8")
) as { version: string };

describe("themeVarPrefix", () => {
  it("matches the package major", () => {
    expect(themeVarPrefix).toBe(`eds${version.split(".")[0]}`);
  });

  it("names token variables by path", () => {
    expect(themeVars.color.background.default).toBe(
      "var(--eds3-color-background-default)"
    );
  });
});
