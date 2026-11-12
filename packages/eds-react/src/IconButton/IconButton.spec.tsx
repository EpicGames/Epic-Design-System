import React from "react";
import { cx } from "classix";
import { render, screen } from "@testing-library/react";
import IconButton from "@epicgames/eds-react/IconButton";
import { commonTests } from "../../../../tests/common-test-utils";
import { progressIndicatorConstruction } from "../ProgressIndicator/progressIndicatorConstruction";
import { iconButtonConstruction } from "./iconButtonConstruction";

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

describe("loading state", () => {
  it("sets aria-disabled on the button", () => {
    render(
      <IconButton
        icon={<ThumbsUpIcon />}
        aria-label="Ok"
        loadingLabel="Loading"
        loading
      />
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-disabled", "true");
  });

  it("replaces aria-label with loadingLabel", () => {
    const ariaLabel = "Ok";
    const loadingLabel = "Loading";
    const { rerender } = render(
      <IconButton
        icon={<ThumbsUpIcon />}
        aria-label={ariaLabel}
        loadingLabel={loadingLabel}
      />
    );
    const buttonEl = screen.getByRole("button");
    expect(buttonEl).toHaveAttribute("aria-label", ariaLabel);

    rerender(
      <IconButton
        icon={<ThumbsUpIcon />}
        aria-label={ariaLabel}
        loadingLabel={loadingLabel}
        loading
      />
    );
    expect(buttonEl).toHaveAttribute("aria-label", loadingLabel);
  });

  it("matches the rendered loadingIndicator", () => {
    render(
      <IconButton
        icon={<ThumbsUpIcon />}
        aria-label="Ok"
        loadingLabel="Loading"
        loading
      />
    );
    // The indicator is `ProgressIndicator`'s `IndicatorCircular`, which applies
    // its own root class before `iconButtonConstruction.loadingIndicator` —
    // `iconButtonConstruction` only positions it and has no contract over
    // `IndicatorCircular`'s own class (see "Not covered" on the construction).
    const indicator = screen.getByRole("progressbar", { hidden: true });
    expect(indicator).toHaveAttribute(
      "class",
      cx(
        progressIndicatorConstruction.circularRoot,
        iconButtonConstruction.loadingIndicator
      )
    );
  });
});

describe("iconButtonConstruction conformance", () => {
  const sizes = ["xl", "lg", "md", "sm"] as const;

  // Every size renders `iconPosition="alone"`, so each of these cases also
  // exercises `base/Button`'s `size × iconPosition` compound variant.
  it.each(sizes)("matches the rendered root for size=%s", size => {
    render(<IconButton icon={<ThumbsUpIcon />} aria-label="Ok" size={size} />);
    expect(screen.getByRole("button")).toHaveAttribute(
      "class",
      iconButtonConstruction.root({ size })
    );
  });

  it("matches the rendered root for variant=ghost", () => {
    render(
      <IconButton icon={<ThumbsUpIcon />} aria-label="Ok" variant="ghost" />
    );
    expect(screen.getByRole("button")).toHaveAttribute(
      "class",
      iconButtonConstruction.root({ variant: "ghost" })
    );
  });

  it("matches the rendered root for iconColor=secondary", () => {
    render(
      <IconButton
        icon={<ThumbsUpIcon />}
        aria-label="Ok"
        iconColor="secondary"
      />
    );
    expect(screen.getByRole("button")).toHaveAttribute(
      "class",
      iconButtonConstruction.root({ iconColor: "secondary" })
    );
  });

  it("matches the rendered root for round", () => {
    render(<IconButton icon={<ThumbsUpIcon />} aria-label="Ok" round />);
    expect(screen.getByRole("button")).toHaveAttribute(
      "class",
      iconButtonConstruction.root({ round: true })
    );
  });

  it("matches the rendered root for loading", () => {
    render(
      <IconButton
        icon={<ThumbsUpIcon />}
        aria-label="Ok"
        loadingLabel="Loading"
        loading
      />
    );
    expect(screen.getByRole("button")).toHaveAttribute(
      "class",
      iconButtonConstruction.root({ loading: true })
    );
  });

  it("matches the icon class", () => {
    render(<IconButton icon={<ThumbsUpIcon />} aria-label="Ok" />);
    const receivedIconProps = ThumbsUpIcon.mock.calls.flat()[0] as {
      className: string;
    };
    expect(receivedIconProps.className).toBe(iconButtonConstruction.icon);
  });
});
