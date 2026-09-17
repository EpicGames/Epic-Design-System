import React from "react";
import { render } from "@testing-library/react";
import { commonTests } from "../../../../tests/common-test-utils";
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
});
