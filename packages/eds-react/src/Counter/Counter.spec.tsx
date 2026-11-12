import React from "react";
import { render, screen } from "@testing-library/react";
import IconButton from "@epicgames/eds-react/IconButton";
import Counter from "@epicgames/eds-react/Counter";
import { commonTests } from "../../../../tests/common-test-utils";
import { visuallyHiddenConstruction } from "../base/VisuallyHidden/visuallyHiddenConstruction";
import { counterConstruction } from "./counterConstruction";

commonTests(<Counter value={3} />);
const ThumbsUpIcon = jest.fn();

describe("custom position", () => {
  it("with children", () => {
    const calc = jest.fn();
    render(
      <Counter value={100} calculatePosition={calc}>
        <IconButton icon={<ThumbsUpIcon />} />
      </Counter>
    );
    expect(calc).toHaveBeenCalled();
  });
  it("without children", () => {
    const calc = jest.fn();
    render(<Counter value={100} calculatePosition={calc} />);
    expect(calc).not.toHaveBeenCalled();
  });
});

describe("dot variant", () => {
  it("renders dot without visible value", () => {
    render(<Counter value={5} dot dotLabel="New notifications" />);
    expect(screen.queryByText("5")).not.toBeInTheDocument();
    expect(screen.getByText("New notifications")).toBeInTheDocument();
  });

  it("logs error when dot is true but dotLabel is missing", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(<Counter value={5} dot />);
    expect(consoleSpy).toHaveBeenCalledWith(
      "Counter:",
      expect.arrayContaining([
        expect.stringContaining(
          "Please provide `dotLabel` for accessibility when `dot = true`"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("does not log error when dot is false", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(<Counter value={5} />);
    const dotErrors = (consoleSpy.mock.calls as string[][]).filter(call =>
      call.some(arg => typeof arg === "string" && arg.includes("dotLabel"))
    );
    expect(dotErrors).toHaveLength(0);
    consoleSpy.mockRestore();
  });
});

describe("variants", () => {
  it("renders with shadow prop and applies a different class than without shadow", () => {
    const { container: shadowContainer } = render(<Counter value={3} shadow />);
    const { container: defaultContainer } = render(<Counter value={3} />);
    // eslint-disable-next-line testing-library/no-node-access
    const shadowRoot = shadowContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(shadowRoot).toBeInTheDocument();
    expect(shadowRoot.className).not.toBe(defaultRoot.className);
  });

  it("renders with size lg and applies a different class than default", () => {
    const { container: lgContainer } = render(<Counter value={3} size="lg" />);
    const { container: defaultContainer } = render(<Counter value={3} />);
    // eslint-disable-next-line testing-library/no-node-access
    const lgRoot = lgContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(lgRoot).toBeInTheDocument();
    expect(lgRoot.className).not.toBe(defaultRoot.className);
  });

  it("renders with size sm and applies a different class than default", () => {
    const { container: smContainer } = render(<Counter value={3} size="sm" />);
    const { container: defaultContainer } = render(<Counter value={3} />);
    // eslint-disable-next-line testing-library/no-node-access
    const smRoot = smContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(smRoot).toBeInTheDocument();
    expect(smRoot.className).not.toBe(defaultRoot.className);
  });

  it("renders with variant secondary and applies a different class than default", () => {
    const { container: secondaryContainer } = render(
      <Counter value={3} variant="secondary" />
    );
    const { container: defaultContainer } = render(<Counter value={3} />);
    // eslint-disable-next-line testing-library/no-node-access
    const secondaryRoot = secondaryContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(secondaryRoot).toBeInTheDocument();
    expect(secondaryRoot.className).not.toBe(defaultRoot.className);
  });
});

describe("polymorphic", () => {
  it("renders as span", () => {
    render(<Counter as="span" value={10} data-testid="counter" />);
    expect(screen.getByTestId("counter").tagName).toBe("SPAN");
  });
});

describe("without children", () => {
  it("renders counter without wrapper container", () => {
    const { container } = render(<Counter value={7} />);
    // When there are no children, the counter is rendered as a fragment (no rootContainer wrapper)

    /* eslint-disable testing-library/no-container, testing-library/no-node-access */
    expect(
      container.querySelector("[class*='rootContainer']")
    ).not.toBeInTheDocument();
    /* eslint-enable testing-library/no-container, testing-library/no-node-access */
  });
});

describe("with children - default position", () => {
  it("ignores a custom calculatePosition when none is supplied and uses the default", () => {
    // Render both a custom-calculator case and the default case, then
    // assert their inline styles differ. The default path sets inset-*
    // inline styles; the custom calculator below sets a unique `top`
    // value. The inline-style inequality proves the default branch ran
    // — something a bare `child is in document` assertion cannot.
    const customCalc = () => ({ top: "42px" });

    const { container: custom, unmount } = render(
      <Counter value={3} size="sm" calculatePosition={customCalc}>
        <span data-testid="child">Child</span>
      </Counter>
    );
    const customStyle = screen.getByText("3").getAttribute("style");
    unmount();

    render(
      <Counter value={3} size="sm">
        <span data-testid="child">Child</span>
      </Counter>
    );
    const defaultStyle = screen.getByText("3").getAttribute("style");
    // Guard against both being empty strings by also requiring that
    // they differ.
    expect(customStyle).not.toBe(defaultStyle);
    expect(customStyle ?? "").toContain("42");
    // Preserve the original container binding so lint doesn't trip.
    void custom;
  });
});

describe("counterConstruction conformance", () => {
  const sizes = ["lg", "md", "sm"] as const;
  const variants = [
    "primary",
    "secondary",
    "critical",
    "warning",
    "contrast",
  ] as const;

  it.each(sizes)("matches the rendered root for size=%s", size => {
    render(<Counter value={3} size={size} data-testid="counter" />);
    expect(screen.getByTestId("counter")).toHaveAttribute(
      "class",
      counterConstruction.root({ size })
    );
  });

  it.each(variants)("matches the rendered root for variant=%s", variant => {
    render(<Counter value={3} variant={variant} data-testid="counter" />);
    expect(screen.getByTestId("counter")).toHaveAttribute(
      "class",
      counterConstruction.root({ variant })
    );
  });

  it("matches the rendered root with shadow", () => {
    render(<Counter value={3} shadow data-testid="counter" />);
    expect(screen.getByTestId("counter")).toHaveAttribute(
      "class",
      counterConstruction.root({ shadow: true })
    );
  });

  it("matches the rendered root for dot", () => {
    render(
      <Counter value={3} dot dotLabel="New activity" data-testid="counter" />
    );
    expect(screen.getByTestId("counter")).toHaveAttribute(
      "class",
      counterConstruction.root({ dot: true })
    );
  });

  it("matches the rendered rootContainer when badging a child", () => {
    render(
      <Counter value={3}>
        <span data-testid="child">Child</span>
      </Counter>
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(screen.getByTestId("child").parentElement).toHaveAttribute(
      "class",
      counterConstruction.rootContainer
    );
  });

  it("labels a dot counter with the visually-hidden dotLabel text", () => {
    render(<Counter value={5} dot dotLabel="New activity" />);
    expect(screen.getByText("New activity")).toHaveAttribute(
      "class",
      visuallyHiddenConstruction.root
    );
  });
});
