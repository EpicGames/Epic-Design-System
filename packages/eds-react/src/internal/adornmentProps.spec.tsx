import React from "react";
import { Icon } from "../Icon";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { adornmentProps } from "./adornmentProps";

// Create mock icon component that matches isIcon detection
const TestIcon = () => <svg />;
TestIcon.displayName = "TestIcon";

describe("adornmentProps", () => {
  describe("icon element", () => {
    it("returns default icon size when no iconSizeProps provided", () => {
      const iconElement = <Icon />;
      const result = adornmentProps(iconElement);

      expect(result).toEqual({ size: 20, color: "secondary" });
    });

    it("returns custom iconSizeProps when provided", () => {
      const iconElement = <Icon />;
      const result = adornmentProps(iconElement, { size: 16 });

      expect(result).toEqual({ size: 16, color: "secondary" });
    });
  });

  describe("button element", () => {
    it("returns default button size when no buttonSizeProps provided", () => {
      const buttonElement = <Button>Click</Button>;
      const result = adornmentProps(buttonElement, undefined, undefined);

      expect(result).toEqual({
        size: "sm",
        variant: "ghost",
        disabled: undefined,
      });
    });

    it("returns custom buttonSizeProps when provided", () => {
      const buttonElement = <Button>Click</Button>;
      const result = adornmentProps(
        buttonElement,
        undefined,
        { size: "xs" },
        true
      );

      expect(result).toEqual({
        size: "xs",
        variant: "ghost",
        disabled: true,
      });
    });

    it("passes disabled state to button", () => {
      const buttonElement = <IconButton icon={<Icon />} />;
      const result = adornmentProps(buttonElement, undefined, undefined, true);

      expect(result).toEqual({
        size: "sm",
        variant: "ghost",
        disabled: true,
      });
    });
  });

  describe("non-icon, non-button element", () => {
    it("returns empty object for unknown element types", () => {
      const spanElement = <span>text</span>;
      const result = adornmentProps(spanElement);

      expect(result).toEqual({});
    });

    it("returns empty object for null/undefined", () => {
      const result = adornmentProps(null);
      expect(result).toEqual({});
    });
  });
});
