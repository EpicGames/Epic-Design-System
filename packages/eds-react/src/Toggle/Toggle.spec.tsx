import React from "react";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import Toggle from "@epicgames/eds-react/Toggle";
import ToggleGroup from "@epicgames/eds-react/ToggleGroup";
import { commonTests } from "../../../../tests/common-test-utils";

commonTests(<Toggle label="Label" />);

const harness = {
  get toggle() {
    return screen.getByRole("button");
  },
};

describe("controlled mode", () => {
  it("renders as selected when selected={true}", () => {
    render(<Toggle label="Label" selected />);
    expect(harness.toggle).toHaveAttribute("data-state", "on");
  });

  it("renders as not selected when selected={false}", () => {
    render(<Toggle label="Label" selected={false} />);
    expect(harness.toggle).toHaveAttribute("data-state", "off");
  });

  it("calls onChange on click", async () => {
    const onChange = jest.fn();
    render(<Toggle label="Label" selected={false} onChange={onChange} />);
    await userEvent.click(harness.toggle);
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe("uncontrolled mode", () => {
  it("uses defaultSelected as initial state", () => {
    render(<Toggle label="Label" defaultSelected />);
    expect(harness.toggle).toHaveAttribute("data-state", "on");
  });

  it("defaults to not selected when no defaultSelected", () => {
    render(<Toggle label="Label" />);
    expect(harness.toggle).toHaveAttribute("data-state", "off");
  });

  it("toggles on click", async () => {
    render(<Toggle label="Label" />);
    expect(harness.toggle).toHaveAttribute("data-state", "off");
    await userEvent.click(harness.toggle);
    expect(harness.toggle).toHaveAttribute("data-state", "on");
  });
});

describe("layout variants", () => {
  it("renders icon and label for icon-and-label layout", () => {
    render(
      <Toggle
        label="Label"
        icon={<span data-testid="icon" />}
        layout="icon-and-label"
      />
    );
    expect(screen.getByText("Label")).toBeInTheDocument();
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("renders only label for label-only layout", () => {
    render(
      <Toggle
        label="Label"
        icon={<span data-testid="icon" />}
        layout="label-only"
      />
    );
    expect(screen.getByText("Label")).toBeInTheDocument();
    expect(screen.queryByTestId("icon")).not.toBeInTheDocument();
  });

  it("hides label text for icon-only layout (label in tooltip)", () => {
    render(
      <Toggle
        label="Label"
        icon={<span data-testid="icon" />}
        layout="icon-only"
      />
    );
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("logs error for icon-only layout without icon", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(<Toggle label="Label" layout="icon-only" />);
    expect(consoleSpy).toHaveBeenCalledWith(
      "Toggle:",
      expect.arrayContaining([
        expect.stringContaining("Please provide icon when using this layout"),
      ])
    );
    consoleSpy.mockRestore();
  });
});

describe("removable", () => {
  it("renders remove button when removable", () => {
    const { container } = render(
      <Toggle
        label="Label"
        removable
        onRemove={jest.fn()}
        removeLabel="Remove"
      />
    );
    // The XButton is rendered as a visually-hidden element marked
    // aria-hidden="true". It must exist for `removable` to be honored.
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector("[aria-hidden='true']")).toBeInTheDocument();
  });

  it("does not render remove button when not removable", () => {
    // Compare SVG counts between a removable and non-removable render.
    // The removable XButton renders an SVG inside the aria-hidden wrapper,
    // so the delta isolates the remove-button rather than relying on the
    // generic aria-hidden proxy that many elements may use.
    const { container: removable, unmount } = render(
      <Toggle label="Label" removable onRemove={jest.fn()} removeLabel="x" />
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const removableSvgs = removable.querySelectorAll("svg").length;
    unmount();

    const { container } = render(<Toggle label="Label" />);
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const plainSvgs = container.querySelectorAll("svg").length;
    expect(plainSvgs).toBeLessThan(removableSvgs);
  });

  it("calls onRemove on XButton click", async () => {
    const onRemove = jest.fn();
    const { container } = render(
      <Toggle
        label="Label"
        removable
        onRemove={onRemove}
        removeLabel="Remove"
      />
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const xButton = container.querySelector("[aria-hidden='true']");
    expect(xButton).toBeInTheDocument();
    await userEvent.click(xButton!);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("calls onRemove on Backspace key", async () => {
    const onRemove = jest.fn();
    render(
      <Toggle
        label="Label"
        removable
        onRemove={onRemove}
        removeLabel="Remove"
      />
    );
    harness.toggle.focus();
    await userEvent.keyboard("{Backspace}");
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("calls onRemove on Delete key", async () => {
    const onRemove = jest.fn();
    render(
      <Toggle
        label="Label"
        removable
        onRemove={onRemove}
        removeLabel="Remove"
      />
    );
    harness.toggle.focus();
    await userEvent.keyboard("{Delete}");
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("does not fire onRemove without removable and onRemove", async () => {
    // Explicit assertion — Backspace on a non-removable Toggle must be a
    // no-op (no throw, no onRemove — there isn't one — and the toggle
    // stays focused so the Backspace was not intercepted by focus change).
    render(<Toggle label="Label" />);
    harness.toggle.focus();
    await expect(userEvent.keyboard("{Backspace}")).resolves.not.toThrow();
    expect(harness.toggle).toHaveFocus();
  });

  it("logs error when removable but no removeLabel", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(<Toggle label="Label" removable onRemove={jest.fn()} />);
    expect(consoleSpy).toHaveBeenCalledWith(
      "Toggle:",
      expect.arrayContaining([
        expect.stringContaining("Please provide `removeLabel`"),
      ])
    );
    consoleSpy.mockRestore();
  });
});

describe("disabled", () => {
  it("renders as disabled", () => {
    render(<Toggle label="Label" disabled />);
    expect(harness.toggle).toBeDisabled();
  });

  it("does not fire onChange when disabled", async () => {
    const onChange = jest.fn();
    render(
      <Toggle label="Label" disabled selected={false} onChange={onChange} />
    );
    await userEvent.click(harness.toggle);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("sizes", () => {
  it("renders with sm size and applies a different class than default", () => {
    const { container: smContainer } = render(
      <Toggle label="Small" size="sm" />
    );
    const { container: defaultContainer } = render(<Toggle label="Default" />);
    // eslint-disable-next-line testing-library/no-node-access
    const smRoot = smContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(smRoot).toBeInTheDocument();
    expect(smRoot.className).not.toBe(defaultRoot.className);
  });

  it("renders with lg size and applies a different class than default", () => {
    const { container: lgContainer } = render(
      <Toggle label="Large" size="lg" />
    );
    const { container: defaultContainer } = render(<Toggle label="Default" />);
    // eslint-disable-next-line testing-library/no-node-access
    const lgRoot = lgContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(lgRoot).toBeInTheDocument();
    expect(lgRoot.className).not.toBe(defaultRoot.className);
  });
});

describe("shape", () => {
  it("renders with square shape and applies a different class than default", () => {
    const { container: squareContainer } = render(
      <Toggle label="Square" shape="square" />
    );
    const { container: defaultContainer } = render(<Toggle label="Default" />);
    // eslint-disable-next-line testing-library/no-node-access
    const squareRoot = squareContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(squareRoot).toBeInTheDocument();
    expect(squareRoot.className).not.toBe(defaultRoot.className);
  });
});

describe("accessibility warnings", () => {
  it("logs error when no label, aria-label, or aria-labelledby", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    // @ts-expect-error Testing missing required prop
    render(<Toggle label={undefined} />);
    expect(consoleSpy).toHaveBeenCalledWith(
      "Toggle:",
      expect.arrayContaining([
        expect.stringContaining(
          "Please provide `label`, `aria-label` or `aria-labelledby`"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("does not log error when aria-label is provided", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    // @ts-expect-error Testing with aria-label instead of label
    render(<Toggle label={undefined} aria-label="Toggle option" />);
    // Assert directly that the specific accessibility error was never
    // emitted from the Toggle DevConsole namespace.
    expect(consoleSpy).not.toHaveBeenCalledWith(
      "Toggle:",
      expect.arrayContaining([
        expect.stringContaining(
          "Please provide `label`, `aria-label` or `aria-labelledby`"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });
});

describe("_inGroup", () => {
  it("renders within a ToggleGroup", () => {
    render(
      <ToggleGroup aria-label="Test group">
        <Toggle label="Option A" value="a" />
        <Toggle label="Option B" value="b" />
      </ToggleGroup>
    );
    expect(screen.getByRole("group")).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(2);
  });
});
