import React from "react";
import { getInvalidChildErrorMessage } from "./getInvalidChildErrorMessage";

describe("getInvalidChildErrorMessage", () => {
  describe("non-element children", () => {
    it("identifies string child", () => {
      const msg = getInvalidChildErrorMessage(
        "hello",
        "MenuItem",
        "MenuSection"
      );
      expect(msg).toBe(
        "MenuSection only accepts MenuItem as children. Received: string"
      );
    });

    it("identifies number child", () => {
      const msg = getInvalidChildErrorMessage(42, "MenuItem", "MenuSection");
      expect(msg).toBe(
        "MenuSection only accepts MenuItem as children. Received: number"
      );
    });

    it("identifies null child", () => {
      const msg = getInvalidChildErrorMessage(null, "MenuItem", "MenuSection");
      expect(msg).toBe(
        "MenuSection only accepts MenuItem as children. Received: null"
      );
    });

    it("identifies undefined child", () => {
      const msg = getInvalidChildErrorMessage(
        undefined,
        "MenuItem",
        "MenuSection"
      );
      expect(msg).toBe(
        "MenuSection only accepts MenuItem as children. Received: undefined"
      );
    });

    it("identifies boolean child", () => {
      const msg = getInvalidChildErrorMessage(true, "MenuItem", "MenuSection");
      expect(msg).toBe(
        "MenuSection only accepts MenuItem as children. Received: boolean"
      );
    });
  });

  describe("React element children", () => {
    it("identifies native HTML element by tag name", () => {
      const child = React.createElement("div");
      const msg = getInvalidChildErrorMessage(child, "Chip", "ChipGroup");
      expect(msg).toBe(
        "ChipGroup only accepts Chip as children. Received: div"
      );
    });

    it("identifies component by displayName", () => {
      const MyComponent = () => null;
      MyComponent.displayName = "MyComponent";
      const child = React.createElement(MyComponent);
      const msg = getInvalidChildErrorMessage(child, "Chip", "ChipGroup");
      expect(msg).toBe(
        "ChipGroup only accepts Chip as children. Received: MyComponent"
      );
    });

    it("identifies component by function name when no displayName", () => {
      function CustomButton() {
        return null;
      }
      const child = React.createElement(CustomButton);
      const msg = getInvalidChildErrorMessage(child, "Chip", "ChipGroup");
      expect(msg).toBe(
        "ChipGroup only accepts Chip as children. Received: CustomButton"
      );
    });

    it("falls back to String(child.type) for anonymous components", () => {
      const Anonymous = (() => {
        const fn = () => null;
        // Remove name and displayName to force the fallback
        Object.defineProperty(fn, "name", { value: "" });
        return fn;
      })();
      const child = React.createElement(Anonymous as React.FC);
      const msg = getInvalidChildErrorMessage(child, "Chip", "ChipGroup");
      // Should fall back to String(child.type) since both displayName and name are empty
      expect(msg).toContain(
        "ChipGroup only accepts Chip as children. Received:"
      );
    });
  });

  describe("additionalMessage", () => {
    it("appends additional message when provided", () => {
      const msg = getInvalidChildErrorMessage(
        "text",
        "MenuItem",
        "MenuSection",
        "Make sure to wrap MenuItem components in a MenuSection."
      );
      expect(msg).toBe(
        "MenuSection only accepts MenuItem as children. Received: string. Make sure to wrap MenuItem components in a MenuSection."
      );
    });

    it("does not append additional message when not provided", () => {
      const msg = getInvalidChildErrorMessage(
        "text",
        "MenuItem",
        "MenuSection"
      );
      expect(msg).toBe(
        "MenuSection only accepts MenuItem as children. Received: string"
      );
      // No trailing sentence beyond "Received: string"
      expect(msg.endsWith("string")).toBe(true);
    });
  });
});
