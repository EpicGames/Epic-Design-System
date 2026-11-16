import React from "react";
import { render, screen } from "@testing-library/react";
import { Stack } from "./Stack";

const child = <p>First paragraph</p>;

describe("Stack", () => {
  describe("gap can be set", () => {
    it("with gap prop", () => {
      render(
        <Stack data-testid="test-stack" gap="8px">
          {child}
        </Stack>
      );
      const stackEl = screen.getByTestId("test-stack");
      expect(stackEl).toHaveStyle("gap: 8px");
    });
    it("with style prop", () => {
      const { rerender } = render(
        <Stack data-testid="test-stack" style={{ gap: "8px" }}>
          {child}
        </Stack>
      );
      const stackEl = screen.getByTestId("test-stack");
      expect(stackEl).toHaveStyle("gap: 8px");

      rerender(
        <Stack data-testid="test-stack" style={{ gap: "10px" }}>
          {child}
        </Stack>
      );
      expect(stackEl).toHaveStyle("gap: 10px");
    });
  });
  describe("default properties", () => {
    it("has correct values", () => {
      render(<Stack data-testid="test-stack">{child}</Stack>);
      const stackEl = screen.getByTestId("test-stack");
      expect(stackEl.nodeName).toBe("DIV");
      expect(stackEl).toHaveStyle("flex-direction: column");
      expect(stackEl).toHaveStyle("flex-wrap: wrap");
      expect(stackEl).toHaveStyle("align-items: stretch");
      expect(stackEl).toHaveStyle("justify-content: flex-start");
    });
    it("can be changed", () => {
      render(
        <Stack
          as="span"
          direction="row"
          noWrap
          align="center"
          justify="center"
          data-testid="test-stack"
        >
          {child}
        </Stack>
      );
      const stackEl = screen.getByTestId("test-stack");
      expect(stackEl.nodeName).toBe("SPAN");
      expect(stackEl).toHaveStyle("flex-direction: row");
      expect(stackEl).toHaveStyle("flex-wrap: nowrap");
      expect(stackEl).toHaveStyle("align-items: center");
      expect(stackEl).toHaveStyle("justify-content: center");
    });
  });
  describe("cross-axis alignment", () => {
    // The keyword matters, not just the visual result: older embedded Chromium
    // builds (the Epic Games Launcher) discard `align-items: start` / `end` at
    // parse time, so the alignment has to be expressed with the flexbox-era
    // keywords that every engine EDS supports understands.
    it.each([
      ["start", "flex-start"],
      ["center", "center"],
      ["end", "flex-end"],
      ["baseline", "baseline"],
      ["stretch", "stretch"],
    ] as const)("applies %s as align-items: %s", (align, alignItems) => {
      render(
        <Stack align={align} data-testid="test-stack">
          {child}
        </Stack>
      );
      expect(screen.getByTestId("test-stack")).toHaveStyle(
        `align-items: ${alignItems}`
      );
    });

    it("aligns to the cross axis independently of direction", () => {
      const { rerender } = render(
        <Stack align="end" direction="column" data-testid="test-stack">
          {child}
        </Stack>
      );
      const stackEl = screen.getByTestId("test-stack");
      expect(stackEl).toHaveStyle("align-items: flex-end");

      rerender(
        <Stack align="end" direction="row" data-testid="test-stack">
          {child}
        </Stack>
      );
      expect(stackEl).toHaveStyle("align-items: flex-end");
    });

    it("lets a consumer className override the alignment", () => {
      // The cascade decides this, not the order of the class attribute: assert
      // the alignment the element actually resolves to, with a real consumer
      // stylesheet competing against the recipe's own rule.
      const consumerStyles = document.createElement("style");
      consumerStyles.textContent = ".test-align { align-items: center; }";
      document.head.append(consumerStyles);

      try {
        render(
          <Stack align="start" className="test-align" data-testid="test-stack">
            {child}
          </Stack>
        );
        expect(screen.getByTestId("test-stack")).toHaveStyle(
          "align-items: center"
        );
      } finally {
        consumerStyles.remove();
      }
    });
  });
});

describe('deprecated justify="baseline"', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('warns and points to align="baseline"', () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    render(<Stack justify="baseline">{child}</Stack>);
    expect(warn).toHaveBeenCalledWith("Stack:", [
      expect.stringContaining('align="baseline"'),
    ]);
  });

  it.each(["start", "center", "space-between"] as const)(
    'does not warn for justify="%s"',
    justify => {
      const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
      render(<Stack justify={justify}>{child}</Stack>);
      expect(warn).not.toHaveBeenCalled();
    }
  );
});
