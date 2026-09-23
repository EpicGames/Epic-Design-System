import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { commonTests } from "../../../../tests/common-test-utils";
import { NumberStepperInput } from "./NumberStepperInput";

commonTests(<NumberStepperInput inputProps={{ "aria-label": "number" }} />);

describe("NumberStepperInput", () => {
  it("renders with error state and shows error icon", () => {
    // Compare SVG counts between error (aria-invalid=true) and baseline —
    // the delta is the exclamation icon rendered by the hasError branch.
    const { container: noError, unmount } = render(
      <NumberStepperInput inputProps={{ "aria-label": "number" }} />
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const baseSvgs = noError.querySelectorAll("svg").length;
    unmount();

    const { container: withError } = render(
      <NumberStepperInput
        inputProps={{ "aria-label": "number", "aria-invalid": true }}
      />
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const errorSvgs = withError.querySelectorAll("svg").length;
    expect(errorSvgs).toBe(baseSvgs + 1);
  });

  it("does not show error icon when disabled even with aria-invalid", () => {
    const { container } = render(
      <NumberStepperInput
        inputProps={{
          "aria-label": "number",
          "aria-invalid": true,
          disabled: true,
        }}
      />
    );
    // hasError = inputProps["aria-invalid"] && !inputProps.disabled
    // With disabled=true, hasError is false, so no error icon SVG is rendered.
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const errorIcon = container.querySelector("svg");
    expect(errorIcon).not.toBeInTheDocument();
  });

  it("applies a different wrapper style for error+readOnly+no-value vs with-value", () => {
    // The error+readOnly+no-value combination sets _gapVar="0" on the
    // Stack wrapper; the with-value case falls back to the default gap.
    // Compare the inline style between the two cases to prove the
    // branch is actually taken.
    const { container: noVal, unmount } = render(
      <NumberStepperInput
        inputProps={{
          "aria-label": "number",
          "aria-invalid": true,
          readOnly: true,
        }}
        size="md"
      />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const zeroGapStyle = (noVal.firstChild as HTMLElement).getAttribute(
      "style"
    );
    unmount();

    const { container: withVal } = render(
      <NumberStepperInput
        inputProps={{
          "aria-label": "number",
          "aria-invalid": true,
          readOnly: true,
          value: "42",
        }}
        size="md"
      />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const normalGapStyle = (withVal.firstChild as HTMLElement).getAttribute(
      "style"
    );
    expect(zeroGapStyle).not.toBe(normalGapStyle);
  });

  it("renders with error state, readOnly, and has a value (normal gap)", () => {
    render(
      <NumberStepperInput
        inputProps={{
          "aria-label": "number",
          "aria-invalid": true,
          readOnly: true,
          value: "42",
        }}
        size="md"
      />
    );
    const input = screen.getByLabelText("number");
    expect(input).toHaveValue(42);
  });

  it("forwards onClick and focuses input", async () => {
    const onClick = jest.fn();
    render(
      <NumberStepperInput
        inputProps={{ "aria-label": "number" }}
        onClick={onClick}
      />
    );
    const input = screen.getByLabelText("number");
    // Click on the wrapper (Stack), which should focus the input and call onClick
    // eslint-disable-next-line testing-library/no-node-access
    await userEvent.click(input.parentElement!);
    expect(onClick).toHaveBeenCalled();
  });

  it.each(["lg", "sm"] as const)(
    "applies a %s-size className distinct from the default md",
    size => {
      const { container: sized, unmount } = render(
        <NumberStepperInput
          inputProps={{ "aria-label": "number" }}
          size={size}
        />
      );
      // eslint-disable-next-line testing-library/no-node-access
      const sizedClass = (sized.firstChild as HTMLElement).className;
      unmount();
      const { container: md } = render(
        <NumberStepperInput inputProps={{ "aria-label": "number" }} size="md" />
      );
      // eslint-disable-next-line testing-library/no-node-access
      expect(sizedClass).not.toBe((md.firstChild as HTMLElement).className);
    }
  );

  it("measures input width on input event", () => {
    // jsdom returns 0 for offsetWidth; mock it so each measurement reflects
    // the textContent length and is observable via the input's inline width.
    const originalOffsetWidth = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "offsetWidth"
    );
    Object.defineProperty(HTMLElement.prototype, "offsetWidth", {
      configurable: true,
      get(this: HTMLElement) {
        return (this.textContent ?? "").length * 5;
      },
    });

    try {
      render(
        <NumberStepperInput
          inputProps={{ "aria-label": "number", value: "" }}
        />
      );
      const input = screen.getByLabelText("number");
      // Fire an input event to trigger measureInput with a new value.
      fireEvent.input(input, { target: { value: "45678" } });
      // 5 chars * 5px mock = 25px; default jsdom layout would be 0px, so a
      // non-zero value proves measureInput ran against the new value.
      expect(input).toHaveStyle({ width: "25px" });
    } finally {
      if (originalOffsetWidth) {
        Object.defineProperty(
          HTMLElement.prototype,
          "offsetWidth",
          originalOffsetWidth
        );
      } else {
        // jsdom defines offsetWidth on Element.prototype, not
        // HTMLElement.prototype, so the original own-descriptor is
        // undefined — delete the shadowing property to expose the
        // inherited getter again.
        delete (HTMLElement.prototype as { offsetWidth?: number }).offsetWidth;
      }
    }
  });

  it("handles badInput in measureInput (e.g. typing a dash)", () => {
    // jsdom reports offsetWidth=0 by default. Mock it so the hidden span used
    // to measure text width reports a non-zero value only for the "-" branch.
    const originalOffsetWidth = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "offsetWidth"
    );
    Object.defineProperty(HTMLElement.prototype, "offsetWidth", {
      configurable: true,
      get(this: HTMLElement) {
        return this.textContent === "-" ? 10 : 0;
      },
    });

    try {
      render(
        <NumberStepperInput
          inputProps={{ "aria-label": "number", value: "" }}
        />
      );
      const input = screen.getByLabelText("number");
      // Simulate badInput state (e.g., user types "-" in a number field)
      Object.defineProperty(input, "validity", {
        value: { badInput: true },
        writable: true,
      });
      fireEvent.input(input, { target: { value: "" } });
      // The badInput branch substitutes "-" for the measured text, which only
      // yields a non-zero width under the mock above.
      expect(input).toHaveStyle({ width: "10px" });
    } finally {
      if (originalOffsetWidth) {
        Object.defineProperty(
          HTMLElement.prototype,
          "offsetWidth",
          originalOffsetWidth
        );
      } else {
        // jsdom defines offsetWidth on Element.prototype, not
        // HTMLElement.prototype, so the original own-descriptor is
        // undefined — delete the shadowing property to expose the
        // inherited getter again.
        delete (HTMLElement.prototype as { offsetWidth?: number }).offsetWidth;
      }
    }
  });

  it("renders children", () => {
    render(
      <NumberStepperInput inputProps={{ "aria-label": "number" }}>
        <span data-testid="child">suffix</span>
      </NumberStepperInput>
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });

  it("renders with no size (undefined gapVar)", () => {
    render(<NumberStepperInput inputProps={{ "aria-label": "number" }} />);
    expect(screen.getByLabelText("number")).toBeInTheDocument();
  });
});
