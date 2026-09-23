import React from "react";
import { render, screen } from "@testing-library/react";
import { commonTests } from "../../../../tests/common-test-utils";
import { Icon } from "./Icon";

commonTests(
  <Icon>
    <rect width="24" height="24" />
  </Icon>
);

// TODO(tests): move ref-forwarding test to common tests
test("forwards the ref", () => {
  const ref = React.createRef<SVGSVGElement>();
  render(<Icon role="img" ref={ref} />);

  const iconEl = screen.getAllByRole("img", { hidden: true })[0];
  expect(ref.current).toBe(iconEl);
});

test("resizes correctly", () => {
  render(<Icon role="img" size={20} />);

  const iconEl = screen.getAllByRole("img", { hidden: true })[0];
  const styleValue = iconEl.getAttribute("style");

  const matchStyle = /iconSizeVar.*: var\(--size-dimension-20.*\)/;

  expect(styleValue).toMatch(matchStyle);
});
