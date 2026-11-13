import React from "react";
import { render, screen } from "@testing-library/react";
import { VisuallyHidden } from "./VisuallyHidden";
import { visuallyHiddenConstruction } from "./visuallyHiddenConstruction";

describe("visuallyHiddenConstruction conformance", () => {
  it("matches the rendered root", () => {
    render(<VisuallyHidden>Hidden content</VisuallyHidden>);
    expect(screen.getByText("Hidden content")).toHaveAttribute(
      "class",
      visuallyHiddenConstruction.root
    );
  });

  it("matches the rendered root on a non-default host element", () => {
    render(
      <VisuallyHidden as="div" data-testid="host">
        Hidden content
      </VisuallyHidden>
    );
    expect(screen.getByTestId("host")).toHaveAttribute(
      "class",
      visuallyHiddenConstruction.root
    );
  });
});
