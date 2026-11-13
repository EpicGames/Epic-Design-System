/* eslint-disable jest-dom/prefer-to-have-attribute */
import React from "react";
import { cx } from "classix";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "@epicgames/eds-react/Button";
import { commonTests } from "../../../../tests/common-test-utils";
import { baseButtonConstruction, buttonClasses } from "../classes/Button";
import {
  buttonConstruction,
  type ButtonSize,
  type Variant,
} from "./buttonConstruction";

const SearchIcon = jest.fn();

commonTests(<Button>Button</Button>);
commonTests(<Button icon={jest.fn()} aria-label="Search" />);

it("has default values", () => {
  render(<Button>Button</Button>);

  const buttonEl = screen.getByRole("button");
  expect(buttonEl.nodeName).toBe("BUTTON");
  expect(buttonEl.getAttribute("class")).toContain("iconPosition_none");
  expect(buttonEl.getAttribute("class")).toContain("cta");
  expect(buttonEl.getAttribute("class")).toContain("md");
  expect(SearchIcon).not.toHaveBeenCalled();
  expect(buttonEl.getAttribute("type")).toBe("button");
});

it("applies no size class when size={false}", () => {
  render(<Button size={false}>Button</Button>);

  const buttonEl = screen.getByRole("button");
  const classes = buttonEl.getAttribute("class") || "";
  expect(classes).not.toContain("size_");
});

describe("with icon", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("has default values", () => {
    render(<Button icon={<SearchIcon />}>Search</Button>);

    const buttonEl = screen.getByRole("button");
    expect(buttonEl.getAttribute("class")).toContain("iconPosition_start");
    expect(SearchIcon).toHaveBeenCalledTimes(1);

    const receivedIconProps = SearchIcon.mock.calls.flat()[0] as {
      className: string;
    };
    expect(receivedIconProps.className).toContain("Button_icon");
  });

  it("has end icon", () => {
    render(
      <Button icon={<SearchIcon />} iconPosition="end">
        Search
      </Button>
    );

    const buttonEl = screen.getByRole("button");
    expect(buttonEl.getAttribute("class")).toContain("iconPosition_end");
    expect(SearchIcon).toHaveBeenCalledTimes(1);
  });

  it("icon only", () => {
    render(<Button icon={<SearchIcon />} iconPosition="end" />);

    const buttonEl = screen.getByRole("button");
    expect(buttonEl.getAttribute("class")).toContain("iconPosition_alone");
    expect(SearchIcon).toHaveBeenCalledTimes(1);
  });
});

describe("loading state", () => {
  it("adds aria-disabled to the button", () => {
    render(
      <Button loading loadingLabel="Search: loading">
        Search
      </Button>
    );

    const buttonEl = screen.getByRole("button");
    expect(buttonEl).toHaveAttribute("aria-disabled", "true");
  });

  it("displays a IndicatorCircular visual cue", () => {
    render(
      <Button loading loadingLabel="Search: loading">
        Search
      </Button>
    );

    const progressEl = screen.getAllByRole("progressbar", {
      hidden: true,
    })[0];

    expect(progressEl).toBeInTheDocument();
    expect(progressEl.getAttribute("class")).toContain(
      "circularIndicator_root"
    );
    expect(progressEl).toHaveAttribute("aria-hidden");
  });

  it("replaces aria-label with loadingLabel", () => {
    const ariaLabel = "ABC";
    const loadingLabel = "DEF";

    const { rerender } = render(
      <Button aria-label={ariaLabel} loadingLabel={loadingLabel}>
        Search
      </Button>
    );

    const buttonEl = screen.getByRole("button");
    expect(buttonEl.getAttribute("aria-label")).toBe(ariaLabel);

    rerender(
      <Button loading aria-label={ariaLabel} loadingLabel={loadingLabel}>
        Search
      </Button>
    );

    expect(buttonEl.getAttribute("aria-label")).toBe(loadingLabel);
  });
});

describe("form tests", () => {
  it("submits form on click", async () => {
    const onSubmit = jest.fn();

    render(
      <form {...{ onSubmit }} id="form1">
        <Button form="form1" type="submit" value="Submit">
          Submit
        </Button>
      </form>
    );

    await userEvent.click(screen.getByText("Submit"));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});

describe("buttonConstruction conformance", () => {
  const sizes: ButtonSize[] = ["xl", "lg", "md", "sm", false];
  const variants: Variant[] = [
    "cta",
    "solid",
    "outline",
    "ghost",
    "contrast",
    "critical",
    "criticalGhost",
  ];

  it.each(variants)(
    "composes published base and wrapper layers for variant=%s",
    variant => {
      const baseVariants = {
        size: "lg" as const,
        fullWidth: true,
        iconPosition: "start" as const,
        loading: true,
      };

      expect(buttonConstruction.root({ ...baseVariants, variant })).toBe(
        cx(
          baseButtonConstruction.root(baseVariants),
          buttonClasses.root,
          buttonClasses.variant[variant]
        )
      );
    }
  );

  it.each(sizes)("matches the rendered root for size=%s", size => {
    render(
      <Button size={size} data-testid="target">
        Button
      </Button>
    );
    expect(screen.getByTestId("target").getAttribute("class")).toBe(
      buttonConstruction.root({ size })
    );
  });

  it.each(variants)("matches the rendered root for variant=%s", variant => {
    render(
      <Button variant={variant} data-testid="target">
        Button
      </Button>
    );
    expect(screen.getByTestId("target").getAttribute("class")).toBe(
      buttonConstruction.root({ variant })
    );
  });

  it.each(["start", "end"] as const)(
    "matches the rendered root for iconPosition=%s",
    iconPosition => {
      render(
        <Button
          icon={<SearchIcon />}
          iconPosition={iconPosition}
          data-testid="target"
        >
          Search
        </Button>
      );
      expect(screen.getByTestId("target").getAttribute("class")).toBe(
        buttonConstruction.root({ iconPosition })
      );
    }
  );

  // `size × iconPosition="alone"` is a compound variant, unreachable from a
  // flat class map, only a call to the recipe resolves it.
  it.each(["xl", "lg", "md", "sm"] as const)(
    "resolves the icon-only compound variant for size=%s",
    size => {
      render(
        <Button
          size={size}
          icon={<SearchIcon />}
          aria-label="Search"
          data-testid="target"
        />
      );
      const resolved = buttonConstruction.root({
        size,
        iconPosition: "alone",
      });
      expect(screen.getByTestId("target").getAttribute("class")).toBe(resolved);
      // The compound class is additional to the plain size and iconPosition ones.
      expect(resolved.split(" ").length).toBeGreaterThan(
        buttonConstruction.root({ size, iconPosition: "start" }).split(" ")
          .length
      );
    }
  );

  it("matches the rendered root for fullWidth", () => {
    render(
      <Button fullWidth data-testid="target">
        Button
      </Button>
    );
    expect(screen.getByTestId("target").getAttribute("class")).toBe(
      buttonConstruction.root({ fullWidth: true })
    );
  });

  it("matches the rendered root for loading", () => {
    render(
      <Button loading loadingLabel="Loading" data-testid="target">
        Button
      </Button>
    );
    expect(screen.getByTestId("target").getAttribute("class")).toBe(
      buttonConstruction.root({ loading: true })
    );
  });

  it("matches the rendered label, icon and loading indicator", () => {
    jest.clearAllMocks();
    const { container } = render(
      <Button icon={<SearchIcon />} loading loadingLabel="Loading">
        Search
      </Button>
    );
    expect(screen.getByText("Search")).toHaveClass(buttonConstruction.label);
    const iconProps = SearchIcon.mock.calls.flat()[0] as { className: string };
    expect(iconProps.className).toContain(buttonConstruction.icon);
    expect(
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      container.querySelector(`.${buttonConstruction.loadingIndicator}`)
    ).toBeInTheDocument();
  });
});

describe("as link", () => {
  it("has no type", () => {
    const label = "Link";
    render(
      <Button as="a" href="#">
        {label}
      </Button>
    );
    expect(screen.getByText(label).getAttribute("type")).toBe(null);
  });
});
