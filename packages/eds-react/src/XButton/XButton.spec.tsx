import React from "react";
import { render, screen } from "@testing-library/react";
import { commonTests } from "../../../../tests/common-test-utils";
import { xButtonConstruction } from "./xButtonConstruction";
import { type XButtonProps, XButton } from ".";

const template = (props?: XButtonProps) => <XButton {...props} />;

describe("<XButton />", () => {
  commonTests(template({ "aria-label": "close" }));
});

describe("size opt-out", () => {
  it("still renders its glyph, since the icon is artwork not geometry", () => {
    const { container } = render(
      template({ "aria-label": "close", size: false })
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("applies a different class than any sized instance", () => {
    const { container: optedOut } = render(
      template({ "aria-label": "close", size: false })
    );
    const { container: sized } = render(
      template({ "aria-label": "close", size: "sm" })
    );
    expect(optedOut.firstElementChild?.className).not.toBe(
      sized.firstElementChild?.className
    );
  });

  it("matches the construction's opted-out root", () => {
    render(template({ "aria-label": "close", size: false }));
    expect(screen.getByRole("button")).toHaveAttribute(
      "class",
      xButtonConstruction.root({ size: false })
    );
  });
});

describe("xButtonConstruction conformance", () => {
  const sizes = ["xl", "lg", "md", "sm", "xs", "xxs"] as const;
  // Every one of the recipe's four `compoundVariants` entries is keyed on a
  // `variant × inverse` pair, and together they cover all four combinations,
  // so any render below exercises a compound-variant branch.
  const combos = [
    { variant: "ghost", inverse: false },
    { variant: "ghost", inverse: true },
    { variant: "solid", inverse: false },
    { variant: "solid", inverse: true },
  ] as const;

  it.each(sizes)("matches the rendered root at size=%s", size => {
    render(<XButton aria-label="close" size={size} />);
    expect(screen.getByRole("button")).toHaveAttribute(
      "class",
      xButtonConstruction.root({ size })
    );
  });

  it.each(combos)(
    "matches the rendered root for variant=$variant inverse=$inverse",
    ({ variant, inverse }) => {
      render(
        <XButton aria-label="close" variant={variant} inverse={inverse} />
      );
      expect(screen.getByRole("button")).toHaveAttribute(
        "class",
        xButtonConstruction.root({ variant, inverse })
      );
    }
  );

  it("matches the rendered root with noDisabledOpacity", () => {
    render(<XButton aria-label="close" noDisabledOpacity />);
    expect(screen.getByRole("button")).toHaveAttribute(
      "class",
      xButtonConstruction.root({ noDisabledOpacity: true })
    );
  });

  it.each(sizes)("matches the rendered icon at size=%s", size => {
    const { container } = render(<XButton aria-label="close" size={size} />);
    expect(
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      container.querySelector(`.${xButtonConstruction.icon}`)
    ).toHaveAttribute("class", xButtonConstruction.icon);
  });

  it("sets data-disabled on the root when disabled", () => {
    render(<XButton aria-label="close" disabled />);
    expect(screen.getByRole("button")).toHaveAttribute("data-disabled", "true");
  });

  it("omits data-disabled on the root when not disabled", () => {
    render(<XButton aria-label="close" />);
    expect(screen.getByRole("button")).not.toHaveAttribute("data-disabled");
  });
});
