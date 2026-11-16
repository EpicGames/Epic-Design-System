import { assignThemeVars } from "./assignThemeVars";
import { themeVars } from "./themeVars.css";

describe("assignThemeVars", () => {
  it("receives the themeVars", () => {
    const mockFn = jest.fn();

    assignThemeVars(mockFn);

    expect(mockFn).toHaveBeenCalledWith(themeVars);
  });

  it("returns styles assigned to CSS vars", () => {
    const testValues = ["#fff", "SomeFont"];
    const cssVarsFormat = /^--.+/;

    const vars = assignThemeVars(theme => ({
      [theme.color.background.default]: testValues[0],
      [theme.font.family.base]: testValues[1],
    }));
    const keys = Object.keys(vars);
    const values = Object.values(vars);

    keys.forEach(key => expect(key).toMatch(cssVarsFormat));
    values.forEach(value => expect(testValues).toContain(value));
  });
});
