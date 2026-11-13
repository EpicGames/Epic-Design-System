import React from "react";
import { render, screen } from "@testing-library/react";
import { commonTests } from "../../../../tests/common-test-utils";
import { Icon } from "./Icon";

commonTests(
  <Icon>
    <rect width="24" height="24" />
  </Icon>
);

test("resizes correctly", () => {
  render(<Icon role="img" size={20} />);

  const iconEl = screen.getAllByRole("img", { hidden: true })[0];
  const styleValue = iconEl.getAttribute("style");

  const matchStyle = /iconSizeVar.*: var\(--eds3-size-dimension-20\)/;

  expect(styleValue).toMatch(matchStyle);
});
