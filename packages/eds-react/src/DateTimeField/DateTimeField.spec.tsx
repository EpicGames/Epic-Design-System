import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { commonTests } from "../../../../tests/common-test-utils";
import * as styles from "./DateTimeField.css";
import { type DateTimeFieldProps, DateTimeField } from ".";

const template = (props?: DateTimeFieldProps) => (
  <DateTimeField label="Label text" helperText="Helper text" {...props} />
);

const harness = {
  get input() {
    return screen.getByRole<HTMLInputElement>("textbox", { hidden: true });
  },
  get dateInput() {
    // eslint-disable-next-line testing-library/no-node-access
    return screen.getByRole<HTMLDivElement>("group").parentElement;
  },
  get dateSegments() {
    const segments = screen.getAllByRole<HTMLDivElement>("spinbutton");
    return Object.fromEntries(
      segments.map(segment => [segment.dataset.type!, segment])
    );
  },
};

const defaultValue = "2024-01-15T10:30:00";
const { size } = styles.inputContainer.classNames.variants;

describe("DateTimeField", () => {
  commonTests(template());

  it("consumes the default properties", () => {
    render(template());

    expect(harness.input).toHaveValue("");
    expect(harness.dateSegments.hour).toBeDefined();
    expect(harness.dateSegments.minute).toBeDefined();
    expect(harness.dateSegments.second).toBeUndefined();
    expect(harness.dateSegments.dayPeriod).toBeDefined();
    expect(harness.dateInput).toHaveClass(size.md);
  });

  it("renders the default placeholder labels", () => {
    render(template({ granularity: "second" }));

    expect(harness.dateSegments.hour).toHaveTextContent("hh");
    expect(harness.dateSegments.minute).toHaveTextContent("mm");
    expect(harness.dateSegments.second).toHaveTextContent("ss");
    expect(harness.dateSegments.dayPeriod).toHaveTextContent("aa");
  });

  it("is uncontrolled", () => {
    render(template({ defaultValue }));

    expect(harness.input).toHaveValue(defaultValue);
  });

  it("is controlled", async () => {
    const onChange = jest.fn();
    render(template({ value: defaultValue, onChange }));

    expect(harness.input).toHaveValue(defaultValue);

    await userEvent.tab();
    await userEvent.keyboard("[ArrowUp]");

    expect(onChange).toHaveBeenCalled();
  });

  describe("sizes", () => {
    it("renders sm size", () => {
      render(template({ size: "sm" }));
      expect(harness.dateInput).toHaveClass(size.sm);
    });

    it("renders md size by default", () => {
      render(template());
      expect(harness.dateInput).toHaveClass(size.md);
    });
  });

  describe("error state", () => {
    it("renders with error message", () => {
      render(template({ error: "Invalid date" }));
      expect(screen.getByText("Invalid date")).toBeInTheDocument();
    });

    it("renders an error icon and sets aria-invalid when error=true", () => {
      // error=true renders the exclamation icon and marks the group as
      // aria-invalid. Compare SVG counts against the non-error render to
      // prove the icon actually appeared, and assert aria-invalid.
      const { container: noError, unmount } = render(template());
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const baseSvgs = noError.querySelectorAll("svg").length;
      unmount();

      const { container: withError } = render(template({ error: true }));
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const errorSvgs = withError.querySelectorAll("svg").length;
      expect(errorSvgs).toBeGreaterThan(baseSvgs);
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const invalidEl = withError.querySelector("[aria-invalid='true']");
      expect(invalidEl).toBeInTheDocument();
    });

    it("suppresses error in disabled state", () => {
      render(template({ error: "Invalid date", disabled: true }));
      // Error should be suppressed, helperText should show instead
      expect(screen.getByText("Helper text")).toBeInTheDocument();
      expect(screen.queryByText("Invalid date")).not.toBeInTheDocument();
    });

    it("suppresses error in readOnly state", () => {
      render(template({ error: "Invalid date", readOnly: true }));
      expect(screen.getByText("Helper text")).toBeInTheDocument();
      expect(screen.queryByText("Invalid date")).not.toBeInTheDocument();
    });
  });

  describe("disabled and readOnly", () => {
    it("sets data-disabled on the group when disabled", () => {
      const { container } = render(template({ disabled: true }));
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      expect(container.querySelector("[data-disabled]")).toBeInTheDocument();
    });

    it("sets data-readonly on the group when readOnly", () => {
      const { container } = render(template({ readOnly: true }));
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      expect(container.querySelector("[data-readonly]")).toBeInTheDocument();
    });
  });

  describe("required", () => {
    it("renders the label asterisk when required", () => {
      const { container } = render(template({ required: true }));
      expect(container).toHaveTextContent(/\*/);
    });
  });

  describe("granularity", () => {
    it("renders with second granularity", () => {
      render(template({ granularity: "second" }));
      expect(harness.dateSegments.second).toBeDefined();
    });
  });

  describe("hourCycle", () => {
    it("renders with 24 hour cycle", () => {
      render(template({ hourCycle: 24 }));
      // With 24h format, dayPeriod should not be present
      expect(harness.dateSegments.dayPeriod).toBeUndefined();
    });
  });

  describe("accessibility", () => {
    it("forwards aria-label to the group", () => {
      render(
        <DateTimeField aria-label="Pick a date" helperText="Helper text" />
      );
      expect(screen.getByRole("group")).toHaveAttribute(
        "aria-label",
        "Pick a date"
      );
    });

    it("forwards aria-labelledby to the group", () => {
      render(
        <>
          <span id="ext-label">External label</span>
          <DateTimeField aria-labelledby="ext-label" helperText="Helper text" />
        </>
      );
      expect(screen.getByRole("group")).toHaveAttribute(
        "aria-labelledby",
        "ext-label"
      );
    });
  });

  describe("subgrid", () => {
    it("renders distinct classNames for subgrid vs flex layout", () => {
      // subgrid toggles a recipe variant on the root layout. Compare
      // subgrid=true and subgrid=false renders to prove the prop drives
      // a class change instead of only that something rendered.
      const { container: subContainer, unmount } = render(
        template({ subgrid: true })
      );
      // eslint-disable-next-line testing-library/no-node-access
      const subClass = (subContainer.firstChild as HTMLElement).className;
      unmount();

      const { container: flexContainer } = render(template({ subgrid: false }));
      // eslint-disable-next-line testing-library/no-node-access
      const flexClass = (flexContainer.firstChild as HTMLElement).className;
      expect(subClass).not.toBe(flexClass);
    });
  });

  describe("null values", () => {
    it("handles null value", () => {
      render(template({ value: null }));
      expect(harness.input).toHaveValue("");
    });

    it("handles null defaultValue", () => {
      render(template({ defaultValue: null }));
      expect(harness.input).toHaveValue("");
    });
  });
});
