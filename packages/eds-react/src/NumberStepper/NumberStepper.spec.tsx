import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NumberStepper from "@epicgames/eds-react/NumberStepper";
import {
  commonTests,
  renderControlled as _renderControlled,
} from "../../../../tests/common-test-utils";

commonTests(
  <NumberStepper
    aria-label="cool number"
    incrementLabel="add"
    decrementLabel="subtract"
  />
);

const defaultProps = {
  "aria-label": "Quantity",
  incrementLabel: "add",
  decrementLabel: "subtract",
};

const harness = {
  get input() {
    return screen.getByRole("spinbutton");
  },
  get addButton() {
    return screen.getByRole("button", { name: "add" });
  },
  get subtractButton() {
    return screen.getByRole("button", { name: "subtract" });
  },
};

describe("increment and decrement", () => {
  it("increments value on plus click", async () => {
    const onChange = jest.fn();
    render(<NumberStepper {...defaultProps} value={5} onChange={onChange} />);
    await userEvent.click(harness.addButton);
    expect(onChange).toHaveBeenCalledWith(6);
  });

  it("decrements value on minus click", async () => {
    const onChange = jest.fn();
    render(<NumberStepper {...defaultProps} value={5} onChange={onChange} />);
    await userEvent.click(harness.subtractButton);
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it("increments from null (empty) to 1", async () => {
    const onChange = jest.fn();
    render(
      <NumberStepper {...defaultProps} value={null} onChange={onChange} />
    );
    await userEvent.click(harness.addButton);
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it("decrements from null (empty) to -1", async () => {
    const onChange = jest.fn();
    render(
      <NumberStepper {...defaultProps} value={null} onChange={onChange} />
    );
    await userEvent.click(harness.subtractButton);
    expect(onChange).toHaveBeenCalledWith(-1);
  });
});

describe("min and max clamping", () => {
  it("disables plus button when max is reached", () => {
    render(<NumberStepper {...defaultProps} value={10} max={10} />);
    expect(harness.addButton).toBeDisabled();
    expect(harness.subtractButton).toBeEnabled();
  });

  it("disables minus button when min is reached", () => {
    render(<NumberStepper {...defaultProps} value={0} min={0} />);
    expect(harness.subtractButton).toBeDisabled();
    expect(harness.addButton).toBeEnabled();
  });

  it("does not disable buttons when null and min/max are set", () => {
    render(<NumberStepper {...defaultProps} value={null} min={0} max={10} />);
    expect(harness.addButton).toBeEnabled();
    expect(harness.subtractButton).toBeEnabled();
  });

  it("clamps increment at max boundary", async () => {
    const onChange = jest.fn();
    render(
      <NumberStepper {...defaultProps} value={9} max={10} onChange={onChange} />
    );
    await userEvent.click(harness.addButton);
    expect(onChange).toHaveBeenCalledWith(10);
  });

  it("clamps decrement at min boundary", async () => {
    const onChange = jest.fn();
    render(
      <NumberStepper {...defaultProps} value={1} min={0} onChange={onChange} />
    );
    await userEvent.click(harness.subtractButton);
    expect(onChange).toHaveBeenCalledWith(0);
  });
});

describe("disabled state", () => {
  it("disables both buttons when disabled", () => {
    render(<NumberStepper {...defaultProps} value={5} disabled />);
    expect(harness.addButton).toBeDisabled();
    expect(harness.subtractButton).toBeDisabled();
    expect(harness.input).toBeDisabled();
  });
});

describe("readOnly state", () => {
  it("disables buttons when readOnly", () => {
    render(<NumberStepper {...defaultProps} value={5} readOnly />);
    expect(harness.addButton).toBeDisabled();
    expect(harness.subtractButton).toBeDisabled();
  });

  it("sets readOnly on input", () => {
    render(<NumberStepper {...defaultProps} value={5} readOnly />);
    expect(harness.input).toHaveAttribute("readonly");
  });
});

describe("error state", () => {
  it("sets aria-invalid on the input when error is true", () => {
    render(
      <NumberStepper
        {...defaultProps}
        value={5}
        error
        aria-describedby="error-msg"
      />
    );
    expect(harness.input).toHaveAttribute("aria-invalid", "true");
  });

  it("does not set aria-invalid when no error", () => {
    render(<NumberStepper {...defaultProps} value={5} />);
    expect(harness.input).not.toHaveAttribute("aria-invalid");
  });
});

describe("size variants", () => {
  it("renders with size sm and applies a different class than md", () => {
    const { container: smContainer } = render(
      <NumberStepper {...defaultProps} value={0} size="sm" />
    );
    const { container: mdContainer } = render(
      <NumberStepper {...defaultProps} value={0} size="md" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const smRoot = smContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const mdRoot = mdContainer.firstChild as HTMLElement;
    expect(smRoot).toBeInTheDocument();
    expect(smRoot.className).not.toBe(mdRoot.className);
  });

  it("renders with size lg and applies a different class than md", () => {
    const { container: lgContainer } = render(
      <NumberStepper {...defaultProps} value={0} size="lg" />
    );
    const { container: mdContainer } = render(
      <NumberStepper {...defaultProps} value={0} size="md" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const lgRoot = lgContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const mdRoot = mdContainer.firstChild as HTMLElement;
    expect(lgRoot).toBeInTheDocument();
    expect(lgRoot.className).not.toBe(mdRoot.className);
  });
});

describe("controlled mode", () => {
  it("displays value in input", () => {
    render(<NumberStepper {...defaultProps} value={42} />);
    expect(harness.input).toHaveValue(42);
  });

  it("displays empty input when value is null", () => {
    render(<NumberStepper {...defaultProps} value={null} />);
    expect(harness.input).toHaveValue(null);
  });
});

describe("uncontrolled mode", () => {
  it("uses defaultValue", () => {
    render(<NumberStepper {...defaultProps} defaultValue={7} />);
    expect(harness.input).toHaveValue(7);
  });
});

describe("form integration", () => {
  it("submits value in a form", () => {
    render(
      <form data-testid="form">
        <NumberStepper {...defaultProps} value={42} name="qty" />
      </form>
    );
    const form = screen.getByTestId("form");
    expect(new FormData(form).get("qty")).toEqual("42");
  });
});

describe("keyboard interaction", () => {
  it("can type a value", async () => {
    const onChange = jest.fn();
    render(
      <NumberStepper
        {...defaultProps}
        defaultValue={null}
        onChange={onChange}
      />
    );
    await userEvent.click(harness.input);
    await userEvent.type(harness.input, "5");
    expect(onChange).toHaveBeenCalledWith(5, expect.any(Object));
  });
});

describe("aria attributes", () => {
  it("aria-controls links buttons to input", () => {
    render(<NumberStepper {...defaultProps} value={0} />);
    const inputId = harness.input.id;
    expect(harness.addButton).toHaveAttribute("aria-controls", inputId);
    expect(harness.subtractButton).toHaveAttribute("aria-controls", inputId);
  });

  it("passes aria-label to input", () => {
    render(<NumberStepper {...defaultProps} value={0} />);
    expect(harness.input).toHaveAttribute("aria-label", "Quantity");
  });

  it("passes aria-labelledby to input", () => {
    render(
      <NumberStepper
        incrementLabel="add"
        decrementLabel="subtract"
        aria-labelledby="my-label"
        value={0}
      />
    );
    expect(harness.input).toHaveAttribute("aria-labelledby", "my-label");
  });
});
