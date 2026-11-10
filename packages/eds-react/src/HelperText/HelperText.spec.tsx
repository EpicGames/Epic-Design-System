import React from "react";
import { render, screen } from "@testing-library/react";
import HelperText from "@epicgames/eds-react/HelperText";
import { commonTests } from "../../../../tests/common-test-utils";
import { helperTextConstruction } from "./helperTextConstruction";

commonTests(<HelperText error>Text</HelperText>);

describe("size opt-out", () => {
  /* eslint-disable testing-library/no-node-access */
  it("matches the construction", () => {
    const { container } = render(<HelperText size={false}>Text</HelperText>);
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      helperTextConstruction.root({ size: false })
    );
  });

  it("applies a different class than any sized instance", () => {
    const optedOut = helperTextConstruction.root({ size: false });
    for (const size of helperTextConstruction.sizeKeys) {
      expect(optedOut).not.toBe(helperTextConstruction.root({ size }));
    }
  });

  it("drops the typography instead of falling back to a ramp", () => {
    const { container } = render(<HelperText size={false}>Text</HelperText>);
    // A surviving ramp would be a silent half-opt-out: right at one size and
    // wrong at the rest.
    for (const size of helperTextConstruction.sizeKeys) {
      expect(container.firstElementChild).not.toHaveClass(
        helperTextConstruction.root({ size }),
        { exact: true }
      );
    }
  });

  it("matches the construction for the error icon", () => {
    render(
      <HelperText error size={false}>
        Text
      </HelperText>
    );

    const icon = screen.getByText("Text").parentElement?.firstElementChild;
    expect(icon).toHaveAttribute(
      "class",
      helperTextConstruction.errorIcon({ size: false })
    );
  });

  it("still renders the error icon, since the glyph is artwork not geometry", () => {
    render(
      <HelperText error size={false}>
        Text
      </HelperText>
    );

    expect(screen.getByText("Text").parentElement?.children).toHaveLength(2);
  });

  it("renders identically to before when size is omitted", () => {
    const { container: omitted } = render(<HelperText>Text</HelperText>);
    const { container: explicit } = render(
      <HelperText size="sm">Text</HelperText>
    );
    expect(omitted.innerHTML).toBe(explicit.innerHTML);
  });
  /* eslint-enable testing-library/no-node-access */
});
