import React from "react";
import { render, screen } from "@testing-library/react";
import IconButton from "@eds/react/IconButton";
import { commonTests } from "../../../../tests/common-test-utils";

const ThumbsUpIcon = jest.fn();

commonTests(<IconButton icon={<ThumbsUpIcon />} aria-label="Ok" />);

beforeEach(() => {
  jest.clearAllMocks();
});

it("receives button icon className", () => {
  render(<IconButton icon={<ThumbsUpIcon />} aria-label="Ok" size="xl" />);
  expect(ThumbsUpIcon).toHaveBeenCalledTimes(1);

  const receivedIconProps = ThumbsUpIcon.mock.calls.flat()[0] as {
    className: string;
  };
  expect(receivedIconProps.className).toContain("Button_icon");
});

it("injects the `round` className", () => {
  render(<IconButton round icon={<ThumbsUpIcon />} aria-label="Ok" />);
  expect(ThumbsUpIcon).toHaveBeenCalledTimes(1);

  const buttonEl = screen.getByRole("button");
  // eslint-disable-next-line jest-dom/prefer-to-have-attribute
  expect(buttonEl.getAttribute("class")).toContain("round");
});
