import isSelected from "./isSelected";
import { mockOptions } from "./";

describe("isSelected tests", () => {
  it("return false if value is null", () => {
    const option = mockOptions[0];
    const value = null;
    expect(isSelected(option, value)).toBe(false);
  });
  it("returns false if value is an empty array", () => {
    const option = mockOptions[0];
    const value = [];
    expect(isSelected(option, value)).toBe(false);
  });
  it("returns false if value is another option", () => {
    const option = mockOptions[0];
    const value = mockOptions[1];
    expect(isSelected(option, value)).toBe(false);
  });
  it("returns false if options doesn't exist in value array", () => {
    const option = { ...mockOptions[0], value: 999 };
    const value = mockOptions;
    expect(isSelected(option, value)).toBe(false);
  });
  it("returns true if option exists in value array", () => {
    const option = mockOptions[0];
    const value = mockOptions;
    expect(isSelected(option, value)).toBe(true);
  });
  it("returns true if value is the same option", () => {
    const option = mockOptions[0];
    const value = mockOptions[0];
    expect(isSelected(option, value)).toBe(true);
  });
});
