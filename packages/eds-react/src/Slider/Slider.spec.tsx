import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import Slider from "@epicgames/eds-react/Slider";
import { commonTests } from "../../../../tests/common-test-utils";

window.ResizeObserver = jest.fn();
window.ResizeObserver.prototype.observe = jest.fn();
window.ResizeObserver.prototype.unobserve = jest.fn();

commonTests(<Slider label="Slider" value={50} />);

const harness = {
  get slider() {
    return screen.getByRole("slider");
  },
  get input() {
    return screen.getByRole("textbox");
  },
};

it("renders with its initial value", () => {
  render(<Slider label="Slider" value={33} />);
  expect(harness.slider).toHaveAttribute("aria-valuenow", "33");
});

it("clamps values correctly", () => {
  render(<Slider label="Slider" value={33} min={0} max={32} />);
  expect(harness.slider).toHaveAttribute("aria-valuenow", "32");
});

it("updates its value", async () => {
  const { rerender } = render(<Slider label="Slider" value={32} />);
  expect(harness.slider).toHaveAttribute("aria-valuenow", "32");

  rerender(<Slider label="Slider" value={0} />);
  await waitFor(() => {
    expect(harness.slider).toHaveAttribute("aria-valuenow", "0");
  });
});

describe("form tests", () => {
  it("input has correct attributes", () => {
    render(
      <form data-testid="form">
        <Slider label="Slider" value={33} name="slider" />
      </form>
    );
    const form = screen.getByTestId("form");
    expect(new FormData(form as HTMLFormElement).get("slider")).toEqual("33");
  });
});

describe("keyboard interaction", () => {
  it("increments value on ArrowUp", async () => {
    const onChange = jest.fn();
    render(<Slider label="Slider" value={50} onChange={onChange} step={1} />);
    harness.input.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(onChange).toHaveBeenCalledWith(51);
  });

  it("decrements value on ArrowDown", async () => {
    const onChange = jest.fn();
    render(<Slider label="Slider" value={50} onChange={onChange} step={1} />);
    harness.input.focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(onChange).toHaveBeenCalledWith(49);
  });

  it("increments by 10x step on Shift+ArrowUp", async () => {
    const onChange = jest.fn();
    render(<Slider label="Slider" value={50} onChange={onChange} step={1} />);
    harness.input.focus();
    await userEvent.keyboard("{Shift>}{ArrowUp}{/Shift}");
    expect(onChange).toHaveBeenCalledWith(60);
  });

  it("decrements by 10x step on Shift+ArrowDown", async () => {
    const onChange = jest.fn();
    render(<Slider label="Slider" value={50} onChange={onChange} step={1} />);
    harness.input.focus();
    await userEvent.keyboard("{Shift>}{ArrowDown}{/Shift}");
    expect(onChange).toHaveBeenCalledWith(40);
  });

  it("blurs input on Enter", async () => {
    const onChange = jest.fn();
    render(<Slider label="Slider" value={50} onChange={onChange} />);
    harness.input.focus();
    expect(harness.input).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(harness.input).not.toHaveFocus();
  });

  it("clamps ArrowUp at max", async () => {
    const onChange = jest.fn();
    render(
      <Slider
        label="Slider"
        value={100}
        max={100}
        onChange={onChange}
        step={1}
      />
    );
    harness.input.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(onChange).toHaveBeenCalledWith(100);
  });

  it("clamps ArrowDown at min", async () => {
    const onChange = jest.fn();
    render(
      <Slider label="Slider" value={0} min={0} onChange={onChange} step={1} />
    );
    harness.input.focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(onChange).toHaveBeenCalledWith(0);
  });
});

describe("input text editing", () => {
  it("shows raw value when focused", async () => {
    render(<Slider label="Slider" value={1234} max={2000} />);
    await userEvent.click(harness.input);
    expect(harness.input).toHaveValue("1234");
  });

  it("shows formatted value when not focused", () => {
    render(<Slider label="Slider" value={1234} max={2000} />);
    // When not focused, the input should show a formatted value
    expect(harness.input).toHaveValue("1,234");
  });

  it("snaps to step on blur with valid numeric input", async () => {
    const onChange = jest.fn();
    render(
      <Slider
        label="Slider"
        value={50}
        onChange={onChange}
        step={5}
        min={0}
        max={100}
      />
    );
    await userEvent.click(harness.input);
    await userEvent.clear(harness.input);
    await userEvent.type(harness.input, "73");
    await userEvent.tab(); // blur
    // Should snap to nearest step (75)
    expect(onChange).toHaveBeenCalledWith(75);
  });

  it("reverts to current value on blur with non-numeric input", async () => {
    const onChange = jest.fn();
    render(<Slider label="Slider" value={50} onChange={onChange} step={1} />);
    await userEvent.click(harness.input);
    await userEvent.clear(harness.input);
    await userEvent.type(harness.input, "abc");
    await userEvent.tab(); // blur
    // Should revert to 50 since "abc" is not numeric
    expect(onChange).toHaveBeenCalledWith(50);
  });

  it("clamps value within min/max on blur", async () => {
    const onChange = jest.fn();
    render(
      <Slider
        label="Slider"
        value={50}
        onChange={onChange}
        min={0}
        max={100}
        step={1}
      />
    );
    await userEvent.click(harness.input);
    await userEvent.clear(harness.input);
    await userEvent.type(harness.input, "150");
    await userEvent.tab(); // blur
    expect(onChange).toHaveBeenCalledWith(100);
  });
});

describe("disabled", () => {
  it("disables the text input", () => {
    render(<Slider label="Slider" value={50} disabled />);
    expect(harness.input).toBeDisabled();
  });

  it("disables the slider thumb", () => {
    render(<Slider label="Slider" value={50} disabled />);
    expect(harness.slider).toHaveAttribute("data-disabled", "");
  });
});

describe("custom format", () => {
  it("displays formatted value with currency format", () => {
    const format = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
    render(<Slider label="Price" value={50} format={format} />);
    expect(harness.input).toHaveValue("$50");
  });
});

describe("uncontrolled mode", () => {
  it("renders with defaultValue", () => {
    render(<Slider label="Slider" defaultValue={75} />);
    expect(harness.slider).toHaveAttribute("aria-valuenow", "75");
  });
});

describe("step and range", () => {
  it("respects custom step", async () => {
    const onChange = jest.fn();
    render(<Slider label="Slider" value={50} onChange={onChange} step={5} />);
    harness.input.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(onChange).toHaveBeenCalledWith(55);
  });

  it("respects custom min", () => {
    render(<Slider label="Slider" value={5} min={10} />);
    expect(harness.slider).toHaveAttribute("aria-valuenow", "10");
  });

  it("renders with decimal step", async () => {
    const onChange = jest.fn();
    render(
      <Slider
        label="Slider"
        value={0.5}
        onChange={onChange}
        step={0.1}
        min={0}
        max={1}
      />
    );
    harness.input.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(onChange).toHaveBeenCalledWith(0.6);
  });
});
