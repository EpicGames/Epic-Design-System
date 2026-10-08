import { render, screen } from "@testing-library/react";
import React from "react";
import { commonTests } from "../../../../tests/common-test-utils";
import { Divider } from "./Divider";
import { dividerConstruction } from "./dividerConstruction";

commonTests(<Divider />);

it("renders as an accessible divider by default", () => {
  render(<Divider />);
  expect(screen.getByRole("separator")).toBeInTheDocument();
});

it("can render as a decorative divider", () => {
  render(<Divider decorative />);
  expect(screen.queryByRole("separator")).not.toBeInTheDocument();
});

it("can render as a vertical divider", () => {
  render(<Divider vertical data-testid="foo" />);
  expect(screen.getByTestId("foo")).toHaveAttribute(
    "aria-orientation",
    "vertical"
  );
});

it("omits aria-orientation on a decorative vertical divider", () => {
  render(<Divider vertical decorative data-testid="foo" />);
  expect(screen.getByTestId("foo")).not.toHaveAttribute("aria-orientation");
});

it("can render as a horizontal divider", () => {
  render(<Divider data-testid="foo" />);
  expect(screen.getByTestId("foo")).toHaveAttribute("role", "separator");
});

describe("dividerConstruction conformance", () => {
  const variants = ["lowEmphasis", "highEmphasis"] as const;

  it.each(variants)("matches the rendered root for variant=%s", variant => {
    render(<Divider variant={variant} data-testid="divider" />);
    expect(screen.getByTestId("divider")).toHaveAttribute(
      "class",
      dividerConstruction.root({ vertical: false, variant })
    );
  });

  it.each(variants)(
    "matches the rendered root for vertical divider, variant=%s",
    variant => {
      render(<Divider vertical variant={variant} data-testid="divider" />);
      expect(screen.getByTestId("divider")).toHaveAttribute(
        "class",
        dividerConstruction.root({ vertical: true, variant })
      );
    }
  );
});
