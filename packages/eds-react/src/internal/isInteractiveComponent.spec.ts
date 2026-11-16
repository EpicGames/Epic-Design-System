import { isInteractiveComponent } from "./isInteractiveComponent";

describe("isInteractiveComponent", () => {
  it("returns false for undefined", () => {
    expect(isInteractiveComponent(undefined)).toBe(false);
  });

  it("returns true for 'button' string tag", () => {
    expect(isInteractiveComponent("button")).toBe(true);
  });

  it("returns true for 'a' string tag", () => {
    expect(isInteractiveComponent("a")).toBe(true);
  });

  it("returns false for 'div' string tag", () => {
    expect(isInteractiveComponent("div")).toBe(false);
  });

  it("returns false for 'span' string tag", () => {
    expect(isInteractiveComponent("span")).toBe(false);
  });

  it("returns true for component with displayName 'Button'", () => {
    const Component = () => null;
    Component.displayName = "Button";
    expect(isInteractiveComponent(Component)).toBe(true);
  });

  it("returns true for component with displayName 'Link'", () => {
    const Component = () => null;
    Component.displayName = "Link";
    expect(isInteractiveComponent(Component)).toBe(true);
  });

  it("returns false for component with other displayName", () => {
    const Component = () => null;
    Component.displayName = "Card";
    expect(isInteractiveComponent(Component)).toBe(false);
  });

  it("returns false for component without displayName", () => {
    const Component = () => null;
    expect(isInteractiveComponent(Component)).toBe(false);
  });
});
