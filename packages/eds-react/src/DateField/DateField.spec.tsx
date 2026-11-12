import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DateField from "@epicgames/eds-react/DateField";
import Modal, { ModalContent } from "@epicgames/eds-react/Modal";
import { commonTests } from "../../../../tests/common-test-utils";
import { EDSProvider } from "../EDSProvider";
import { lowDensityThemeClass } from "../theme";
import { field as textFieldField } from "../TextField/TextField.css";
import { type DateFieldProps } from "./DateField";

// Mock the lazy-loaded calendar modules to avoid Suspense/async issues in tests.
jest.mock("../react-aria-imports/Calendar", () => ({
  __esModule: true,
  default: (_props: Record<string, unknown>) => (
    <div data-testid="calendar-mock" />
  ),
}));
jest.mock("../react-aria-imports/RangeCalendar", () => ({
  __esModule: true,
  default: (_props: Record<string, unknown>) => (
    <div data-testid="range-calendar-mock" />
  ),
}));

const defaultProps: DateFieldProps = {
  value: null,
  label: "Label text",
  helperText: "Helper text",
  calendarButtonLabel: "Calendar",
  previousMonthLabel: "Previous month",
  nextMonthLabel: "Next month",
  timeZone: "UTC",
};

const template = (overrides?: Partial<DateFieldProps>) => (
  <DateField {...defaultProps} {...overrides} />
);

commonTests(template());

// ---------------------------------------------------------------------------
// Label variants
// ---------------------------------------------------------------------------
describe("label variants", () => {
  it("renders a visible label when label prop is provided", () => {
    render(template({ label: "Date label" }));
    expect(screen.getByText("Date label")).toBeInTheDocument();
  });

  it("renders without visible label when aria-label is provided", () => {
    render(template({ label: undefined, "aria-label": "Hidden label" }));
    expect(screen.queryByText("Label text")).not.toBeInTheDocument();
  });

  it("renders without visible label when aria-labelledby is provided", () => {
    const { container: _container } = render(
      <>
        <span id="external-label">External</span>
        {template({
          label: undefined,
          "aria-labelledby": "external-label",
        })}
      </>
    );
    expect(screen.queryByText("Label text")).not.toBeInTheDocument();
  });

  it("logs error when no label, aria-label, or aria-labelledby is given", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(template({ label: undefined }));
    expect(consoleSpy).toHaveBeenCalledWith(
      "DateField:",
      expect.arrayContaining([expect.stringContaining("aria-labelledby")])
    );
    consoleSpy.mockRestore();
  });
});

// ---------------------------------------------------------------------------
// Error states
// ---------------------------------------------------------------------------
describe("error states", () => {
  it("renders with error={true} showing warning icon", () => {
    // `container.querySelector("svg")` is fragile because the component
    // already renders a calendar chevron SVG. Compare SVG counts between
    // error=true and the non-error baseline — the delta is the error icon.

    const { container: noError } = render(template({ helperText: "Help" }));
    const { container: withError } = render(
      template({ error: true, helperText: "Help" })
    );
    // Helper text still renders because errorContent is null when error=true.
    expect(screen.getAllByText("Help").length).toBeGreaterThan(0);
    // eslint-disable-next-line testing-library/no-node-access
    const baseSvgs = noError.querySelectorAll("svg").length;
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const errorSvgs = withError.querySelectorAll("svg").length;
    expect(errorSvgs).toBe(baseSvgs + 1);
  });

  it("renders with error as ReactNode showing error message instead of helper text", () => {
    render(template({ error: "Something went wrong", helperText: "Help" }));
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    expect(screen.queryByText("Help")).not.toBeInTheDocument();
  });

  it("renders with error as JSX element", () => {
    render(
      template({
        error: <span data-testid="custom-error">Custom error</span>,
        helperText: "Help",
      })
    );
    expect(screen.getByTestId("custom-error")).toBeInTheDocument();
    expect(screen.queryByText("Help")).not.toBeInTheDocument();
  });

  it("sets aria-invalid on the input group when error is truthy", () => {
    const { container } = render(template({ error: true }));

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const group = container.querySelector("[aria-invalid='true']");
    expect(group).toBeInTheDocument();
  });

  it("does not set aria-invalid when there is no error", () => {
    const { container } = render(template({ error: undefined }));

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const group = container.querySelector("[aria-invalid]");
    expect(group).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// HelperText
// ---------------------------------------------------------------------------
describe("helperText", () => {
  it("renders helper text when provided", () => {
    render(template({ helperText: "Helpful hint" }));
    expect(screen.getByText("Helpful hint")).toBeInTheDocument();
  });

  it("does not render helper text when not provided", () => {
    render(template({ helperText: undefined }));
    expect(screen.queryByText("Helper text")).not.toBeInTheDocument();
  });

  it("replaces helper text with error content when error is a ReactNode", () => {
    render(template({ helperText: "Helpful hint", error: "Error msg" }));
    expect(screen.queryByText("Helpful hint")).not.toBeInTheDocument();
    expect(screen.getByText("Error msg")).toBeInTheDocument();
  });

  it("keeps helper text visible when error is boolean true (no error message)", () => {
    render(template({ helperText: "Helpful hint", error: true }));
    // error=true means errorContent=null, helperTextContent falls back to helperText
    expect(screen.getByText("Helpful hint")).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------
describe("sizes", () => {
  // Assert the exact TextField field recipe variant class is applied so the
  // test fails when the `size` prop stops flowing to the field classes —
  // not just when any incidental className differs.
  it.each(["sm", "md", "lg"] as const)(
    "applies the %s size variant class to the field",
    size => {
      render(template({ size }));
      const field = screen.getByRole("group");
      expect(field).toHaveClass(textFieldField.classNames.variants.size[size]);
    }
  );
});

// ---------------------------------------------------------------------------
// Disabled
// ---------------------------------------------------------------------------
describe("disabled", () => {
  it("disables the date field", () => {
    const { container } = render(template({ disabled: true }));
    // react-aria sets data-disabled on the group

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const group = container.querySelector("[data-disabled]");
    expect(group).toBeInTheDocument();
  });

  it("disables the calendar button when disabled", () => {
    render(template({ disabled: true }));
    const buttons = screen.getAllByRole("button");
    const calendarBtn = buttons.find(
      b => b.getAttribute("aria-label") === "Calendar"
    );
    expect(calendarBtn).toBeDisabled();
  });
});

// ---------------------------------------------------------------------------
// ReadOnly
// ---------------------------------------------------------------------------
describe("readOnly", () => {
  it("disables the calendar button when readOnly", () => {
    render(template({ readOnly: true }));
    const buttons = screen.getAllByRole("button");
    const calendarBtn = buttons.find(
      b => b.getAttribute("aria-label") === "Calendar"
    );
    expect(calendarBtn).toBeDisabled();
  });

  it("does not call onChange in readOnly mode", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(template({ readOnly: true, value: "2024-01-15", onChange }));
    // Attempt to edit a date segment — readOnly must block the change.
    const group = screen.getByRole("group");
    const spinbuttons = within(group).getAllByRole("spinbutton");
    await user.click(spinbuttons[0]);
    await user.keyboard("06");
    await user.keyboard("15");
    await user.keyboard("2024");
    expect(onChange).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// Required
// ---------------------------------------------------------------------------
describe("required", () => {
  it("renders a required-indicator asterisk on the label", () => {
    // The internal Label component appends " *" when required; the bare
    // asterisk is the user-visible signal of the required state here.
    const { container: requiredContainer } = render(
      template({ required: true })
    );
    const { container: optionalContainer } = render(template());
    expect(requiredContainer).toHaveTextContent(/\*/);
    expect(optionalContainer).not.toHaveTextContent(/\*/);
  });
});

// ---------------------------------------------------------------------------
// rangeSelector
// ---------------------------------------------------------------------------
describe("rangeSelector", () => {
  it("renders a date range picker when rangeSelector is true", () => {
    render(
      <DateField
        rangeSelector
        value={null}
        label="Date range"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    // The range separator dash is the observable signal that the range
    // variant rendered — the redundant firstChild assertion is dropped.
    expect(screen.getByText("—")).toBeInTheDocument();
  });

  it("renders a date range picker with a value", () => {
    render(
      <DateField
        rangeSelector
        value={{ start: "2024-01-01", end: "2024-01-15" }}
        label="Date range"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    expect(screen.getByText("—")).toBeInTheDocument();
  });

  it("renders error icon in range selector with error={true}", () => {
    // Compare SVG counts between error=true and the non-error baseline —
    // calendar chevron SVGs are always present, so the delta is the
    // error icon itself.
    const { container: noError } = render(
      <DateField
        rangeSelector
        value={null}
        label="Date range"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    const { container: withError } = render(
      <DateField
        rangeSelector
        value={null}
        label="Date range"
        error={true}
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const baseSvgs = noError.querySelectorAll("svg").length;
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const errorSvgs = withError.querySelectorAll("svg").length;
    expect(errorSvgs).toBe(baseSvgs + 1);
  });

  it("renders error message in range selector", () => {
    render(
      <DateField
        rangeSelector
        value={null}
        label="Date range"
        error="Range error"
        helperText="Range help"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    expect(screen.getByText("Range error")).toBeInTheDocument();
    expect(screen.queryByText("Range help")).not.toBeInTheDocument();
  });

  it("renders helper text in range selector", () => {
    render(
      <DateField
        rangeSelector
        value={null}
        label="Date range"
        helperText="Range help"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    expect(screen.getByText("Range help")).toBeInTheDocument();
  });

  it("renders range selector without label when aria-label is provided", () => {
    render(
      <DateField
        rangeSelector
        value={null}
        aria-label="Date range"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    expect(screen.getByText("—")).toBeInTheDocument();
  });

  it("disables calendar button in range selector when disabled", () => {
    render(
      <DateField
        rangeSelector
        value={null}
        label="Date range"
        disabled
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    const buttons = screen.getAllByRole("button");
    const calendarBtn = buttons.find(
      b => b.getAttribute("aria-label") === "Calendar"
    );
    expect(calendarBtn).toBeDisabled();
  });

  it("disables calendar button in range selector when readOnly", () => {
    render(
      <DateField
        rangeSelector
        value={null}
        label="Date range"
        readOnly
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    const buttons = screen.getAllByRole("button");
    const calendarBtn = buttons.find(
      b => b.getAttribute("aria-label") === "Calendar"
    );
    expect(calendarBtn).toBeDisabled();
  });
});

// ---------------------------------------------------------------------------
// Min/max validation
// ---------------------------------------------------------------------------
describe("min/max validation", () => {
  // Smoke test: each prop combination should mount without crashing.
  // Observable behavior is covered by the dedicated validation/onChange
  // tests below; these rows only ensure the prop branches don't throw.
  it.each([
    { label: "minValue only", props: { minValue: "2024-01-01" } },
    { label: "maxValue only", props: { maxValue: "2024-12-31" } },
    {
      label: "both min and max",
      props: { minValue: "2024-01-01", maxValue: "2024-12-31" },
    },
    { label: "null min and max", props: { minValue: null, maxValue: null } },
    {
      label: "min with explicit undefined max",
      props: { minValue: "2024-01-01", maxValue: undefined },
    },
    {
      label: "max with explicit undefined min",
      props: { minValue: undefined, maxValue: "2024-12-31" },
    },
  ])("mounts with $label without crashing", ({ props }) => {
    expect(() =>
      render(template({ ...props, value: "2024-06-15" }))
    ).not.toThrow();
    expect(screen.getByRole("group")).toBeInTheDocument();
  });

  it("logs error and ignores constraints when minValue > maxValue", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      template({
        minValue: "2024-12-31",
        maxValue: "2024-01-01",
        value: "2024-06-15",
      })
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "DateField:",
      expect.arrayContaining([
        expect.stringContaining(
          "`minValue` must be less than or equal to `maxValue`"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("accepts valid minValue and maxValue in range selector mode without warning", () => {
    // Valid min <= max must NOT trigger the "`minValue` must be less
    // than or equal to `maxValue`" DevConsole warning that the
    // companion "ignores invalid min/max" test verifies.
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      <DateField
        rangeSelector
        value={{ start: "2024-03-01", end: "2024-03-15" }}
        minValue="2024-01-01"
        maxValue="2024-12-31"
        label="Date range"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    expect(consoleSpy).not.toHaveBeenCalledWith(
      "DateField:",
      expect.arrayContaining([
        expect.stringContaining(
          "`minValue` must be less than or equal to `maxValue`"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("ignores invalid min/max in range selector mode", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      <DateField
        rangeSelector
        value={null}
        minValue="2024-12-31"
        maxValue="2024-01-01"
        label="Date range"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "DateField:",
      expect.arrayContaining([
        expect.stringContaining(
          "`minValue` must be less than or equal to `maxValue`"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });
});

// ---------------------------------------------------------------------------
// Subgrid
// ---------------------------------------------------------------------------
describe("subgrid", () => {
  // The subgrid prop toggles grid-vs-flex layout internally; the CSS is
  // covered by VR tests. Here we only assert both branches mount cleanly.
  it.each([
    { label: "single mode true", subgrid: true },
    { label: "single mode false", subgrid: false },
  ])("mounts with $label without crashing", ({ subgrid }) => {
    expect(() => render(template({ subgrid }))).not.toThrow();
    expect(screen.getByRole("group")).toBeInTheDocument();
  });

  it("mounts in range-selector mode with subgrid", () => {
    expect(() =>
      render(
        <DateField
          rangeSelector
          value={null}
          label="Date range"
          subgrid
          calendarButtonLabel="Calendar"
          previousMonthLabel="Previous month"
          nextMonthLabel="Next month"
          timeZone="UTC"
        />
      )
    ).not.toThrow();
  });
});

// ---------------------------------------------------------------------------
// Value handling (single mode)
// ---------------------------------------------------------------------------
describe("value handling", () => {
  it("shows a placeholder when value is null", () => {
    render(template({ value: null }));
    // react-aria fills each date segment with a placeholder ("mm", "dd",
    // "yyyy") when no value is set — a stable, observable signal.
    const group = screen.getByRole("group");
    const placeholders = within(group)
      .getAllByRole("spinbutton")
      .map(el => el.getAttribute("aria-valuetext"));
    expect(placeholders.every(text => text === "Empty")).toBe(true);
  });

  it("reflects the provided date value in each segment", () => {
    render(template({ value: "2024-06-15" }));
    const group = screen.getByRole("group");
    const valuesByType: Record<string, string> = {};
    for (const el of within(group).getAllByRole("spinbutton")) {
      const type = el.getAttribute("data-type") ?? "";
      valuesByType[type] = el.textContent?.trim() ?? "";
    }
    expect(valuesByType).toMatchObject({
      month: "6",
      day: "15",
      year: "2024",
    });
  });
});

// ---------------------------------------------------------------------------
// Localization via EDSProvider
// ---------------------------------------------------------------------------
describe("localization", () => {
  // eslint-disable-next-line @typescript-eslint/require-await
  it("uses localization strings from EDSProvider", async () => {
    render(
      <EDSProvider
        themeClass={lowDensityThemeClass}
        noI18nProvider
        localization={{
          DateField: {
            calendarButtonLabel: "Open calendar",
            previousMonthLabel: "Go back",
            nextMonthLabel: "Go forward",
          },
        }}
      >
        <DateField value={null} label="Date" timeZone="UTC" />
      </EDSProvider>
    );
    const buttons = screen.getAllByRole("button");
    const calendarBtn = buttons.find(
      b => b.getAttribute("aria-label") === "Open calendar"
    );
    expect(calendarBtn).toBeInTheDocument();
  });

  it("prefers prop labels over EDSProvider labels", () => {
    render(
      <EDSProvider
        themeClass={lowDensityThemeClass}
        noI18nProvider
        localization={{
          DateField: {
            calendarButtonLabel: "Provider calendar",
          },
        }}
      >
        <DateField
          value={null}
          label="Date"
          calendarButtonLabel="Prop calendar"
          timeZone="UTC"
        />
      </EDSProvider>
    );
    const buttons = screen.getAllByRole("button");
    const calendarBtn = buttons.find(
      b => b.getAttribute("aria-label") === "Prop calendar"
    );
    expect(calendarBtn).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// aria-describedby linking
// ---------------------------------------------------------------------------
describe("aria-describedby", () => {
  it("links the input group to helper text via aria-describedby", () => {
    const { container } = render(template({ helperText: "Descriptive text" }));

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const group = container.querySelector("[aria-describedby]");
    expect(group).toBeInTheDocument();
    const describedById = group!.getAttribute("aria-describedby");

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const helperEl = container.querySelector(`#${describedById}`);
    expect(helperEl).toBeInTheDocument();
  });

  it("does not set aria-describedby when no helper text or error content", () => {
    const { container } = render(
      template({ helperText: undefined, error: undefined })
    );

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const group = container.querySelector("[aria-describedby]");
    expect(group).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// className passthrough
// ---------------------------------------------------------------------------
describe("className", () => {
  it("applies custom className to root element", () => {
    const { container } = render(template({ className: "my-custom-class" }));

    // eslint-disable-next-line testing-library/no-node-access
    expect((container.firstChild as HTMLElement)?.classList).toContain(
      "my-custom-class"
    );
  });
});

// ---------------------------------------------------------------------------
// SelectedDateAnnouncer (live region)
// ---------------------------------------------------------------------------
describe("SelectedDateAnnouncer", () => {
  it("does not announce on initial mount", () => {
    render(template({ value: "2024-06-15" }));
    // The live region should be empty on initial mount

    // eslint-disable-next-line testing-library/no-node-access
    const liveRegion = document.querySelector("[aria-live='polite']");
    expect(liveRegion).toBeInTheDocument();
    expect(liveRegion).toHaveTextContent("");
  });

  it("announces date change when value changes", () => {
    const { rerender } = render(template({ value: "2024-06-15" }));
    rerender(template({ value: "2024-06-20" }));

    // eslint-disable-next-line testing-library/no-node-access
    const liveRegion = document.querySelector("[aria-live='polite']");
    expect(liveRegion).toBeInTheDocument();
    // Should contain the formatted date
    expect(liveRegion!).not.toHaveTextContent("");
  });

  it("appends selectedDateLabel to announcement", () => {
    const { rerender } = render(
      template({ value: "2024-06-15", selectedDateLabel: "selected" })
    );
    rerender(template({ value: "2024-06-20", selectedDateLabel: "selected" }));

    // eslint-disable-next-line testing-library/no-node-access
    const liveRegion = document.querySelector("[aria-live='polite']");
    expect(liveRegion!).toHaveTextContent(/selected/);
  });

  it("does not announce when value changes to null", () => {
    const { rerender } = render(template({ value: "2024-06-15" }));
    rerender(template({ value: null }));

    // eslint-disable-next-line testing-library/no-node-access
    const liveRegion = document.querySelector("[aria-live='polite']");
    // Should remain empty because the new value is null
    expect(liveRegion).toHaveTextContent("");
  });

  it("does not render announcer in range selector mode", () => {
    render(
      <DateField
        rangeSelector
        value={null}
        label="Date range"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    // The SelectedDateAnnouncer is only in single-date mode

    // eslint-disable-next-line testing-library/no-node-access
    const liveRegion = document.querySelector("[aria-live='polite']");
    expect(liveRegion).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// onChange callback
// ---------------------------------------------------------------------------
describe("onChange", () => {
  it("does not throw when the user types without an onChange handler", async () => {
    const user = userEvent.setup();
    render(template({ onChange: undefined }));
    // Typing into a segment without an onChange prop should be a no-op.
    const group = screen.getByRole("group");
    const spinbuttons = within(group).getAllByRole("spinbutton");
    await expect(
      (async () => {
        await user.click(spinbuttons[0]);
        await user.keyboard("06");
      })()
    ).resolves.not.toThrow();
  });
});

// ---------------------------------------------------------------------------
// Keyboard interaction / onChange via date segments
// ---------------------------------------------------------------------------
describe("keyboard interaction", () => {
  it("calls onChange when a date is entered via keyboard in single mode", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(
      template({
        value: null,
        onChange,
        label: "Date",
      })
    );
    // Focus the first date segment (month) and type values
    const group = screen.getByRole("group");

    // eslint-disable-next-line testing-library/no-node-access
    const segments = group.querySelectorAll("[data-type]");
    // The date segments should be present (month, day, year at minimum)
    expect(segments.length).toBeGreaterThan(0);
    // Click on the first spinbutton (month segment)
    const spinbuttons = within(group).getAllByRole("spinbutton");
    expect(spinbuttons.length).toBeGreaterThanOrEqual(3);
    await user.click(spinbuttons[0]);
    await user.keyboard("06");
    await user.keyboard("15");
    await user.keyboard("2024");
    expect(onChange).toHaveBeenCalledWith(expect.any(String));
  });

  // Range selector onChange cannot be reliably tested via keyboard because
  // the range calendar is lazy-loaded and mocked in this test suite.
  // Range rendering is covered by the "renders range date field" test above.
});

// ---------------------------------------------------------------------------
// Modal integration — regression
// ---------------------------------------------------------------------------
// `Internal_Popover` consumes `ModalPortalContext` so that the calendar
// popover portals INSIDE the Modal dialog. Without this, react-aria's
// `ModalOverlay` marks the popover (portaled to document.body) as `inert`
// and the calendar becomes non-interactive regardless of z-index.
describe("Modal integration", () => {
  // Returns the closest ancestor of `el` (inclusive) that has the `inert`
  // attribute set to a non-"false" value, or null if none. jsdom honors
  // the attribute in the DOM tree even though it does not enforce
  // interactivity at runtime — the attribute presence is the signal
  // react-aria applies and is the bug condition we are guarding against.
  const findInertAncestor = (el: HTMLElement | null): HTMLElement | null => {
    let cur: HTMLElement | null = el;
    while (cur) {
      if (cur.hasAttribute("inert")) {
        const v = cur.getAttribute("inert");
        if (v !== "false") return cur;
      }
      // eslint-disable-next-line testing-library/no-node-access
      cur = cur.parentElement;
    }
    return null;
  };

  it("opens the calendar popover inside the Modal dialog and keeps it interactive", async () => {
    const user = userEvent.setup();
    render(
      <Modal isOpen onOpenChange={() => {}} aria-label="Test modal">
        <ModalContent>
          <DateField
            value={null}
            label="Date"
            calendarButtonLabel="Calendar"
            previousMonthLabel="Previous month"
            nextMonthLabel="Next month"
            timeZone="UTC"
          />
        </ModalContent>
      </Modal>
    );

    // Open the calendar popover via the accessible name on the icon button.
    // The IconButton's accessible name does not surface as the "name"
    // role-option in jsdom + RAC's labelledby chain, so match by the
    // aria-label attribute — matches every other test in this file.
    const calendarBtn = screen
      .getAllByRole("button")
      .find(b => b.getAttribute("aria-label") === "Calendar");
    expect(calendarBtn).toBeDefined();
    await user.click(calendarBtn!);

    // The mocked Calendar is rendered, proving the popover opened.
    const calendarMock = await screen.findByTestId("calendar-mock");
    expect(calendarMock).toBeInTheDocument();

    // The calendar must live INSIDE the Modal dialog (not as an `inert`
    // sibling of the Modal overlay in document.body). Two dialogs exist
    // here — the Modal's outer dialog and react-aria's CalendarDialog
    // inside the popover — so match the Modal explicitly by aria-label.
    const modalDialog = screen.getByRole("dialog", { name: "Test modal" });
    expect(modalDialog.contains(calendarMock)).toBe(true);
    // No ancestor between the calendar and document.body has the `inert`
    // attribute set. This is the exact failure mode pre-fix.
    expect(findInertAncestor(calendarMock)).toBeNull();

    // Keyboard interactivity: Escape closes the popover. If the popover
    // subtree were `inert`, the keydown handler would never receive the
    // event and the calendar would remain mounted — so this assertion
    // guards the user-facing symptom, not just the DOM structure.
    await user.keyboard("{Escape}");
    expect(screen.queryByTestId("calendar-mock")).not.toBeInTheDocument();
  });

  it("portals the calendar popover out of the DateField root when no Modal ancestor exists", async () => {
    const user = userEvent.setup();
    const { container } = render(template());

    // The IconButton's accessible name does not surface as the "name"
    // role-option in jsdom + RAC's labelledby chain, so match by the
    // aria-label attribute — matches every other test in this file.
    const calendarBtn = screen
      .getAllByRole("button")
      .find(b => b.getAttribute("aria-label") === "Calendar");
    expect(calendarBtn).toBeDefined();
    await user.click(calendarBtn!);

    const calendarMock = await screen.findByTestId("calendar-mock");
    expect(calendarMock).toBeInTheDocument();
    // Without a Modal ancestor the popover MUST portal out of the
    // DateField render container — this is the precise inverse of the
    // in-Modal test (which proves the popover is contained by the
    // Modal dialog). If react-aria stopped portaling, calendarMock
    // would still be inside the RTL container.
    // eslint-disable-next-line testing-library/no-container
    expect(container.contains(calendarMock)).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Ref forwarding
// ---------------------------------------------------------------------------
describe("ref forwarding", () => {
  it("forwards ref to the root element", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<DateField {...defaultProps} ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLElement);
  });
});

// ---------------------------------------------------------------------------
// Edge cases
// ---------------------------------------------------------------------------
describe("edge cases", () => {
  it("handles error={false} as no error", () => {
    const { container } = render(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-explicit-any
      template({ error: false as any, helperText: "Help" })
    );
    expect(screen.getByText("Help")).toBeInTheDocument();

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const group = container.querySelector("[aria-invalid]");
    expect(group).not.toBeInTheDocument();
  });

  it("handles error={''} (empty string) as no error", () => {
    const { container: _c } = render(
      template({ error: "", helperText: "Help" })
    );
    // errorContent = "", which is falsy, so helperTextContent = "" || "Help" = "Help"
    expect(screen.getByText("Help")).toBeInTheDocument();
  });

  it("handles timeZone=undefined for SelectedDateAnnouncer", () => {
    const { rerender } = render(
      template({ value: "2024-06-15", timeZone: undefined })
    );
    rerender(template({ value: "2024-06-20", timeZone: undefined }));

    // eslint-disable-next-line testing-library/no-node-access
    const liveRegion = document.querySelector("[aria-live='polite']");
    // The live region should exist; announcement uses "UTC" fallback
    expect(liveRegion).toBeInTheDocument();
  });

  it("rangeSelector with disabled and readOnly both set", () => {
    render(
      <DateField
        rangeSelector
        value={null}
        label="Date range"
        disabled
        readOnly
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    const buttons = screen.getAllByRole("button");
    const calendarBtn = buttons.find(
      b => b.getAttribute("aria-label") === "Calendar"
    );
    expect(calendarBtn).toBeDisabled();
  });

  it("single mode with disabled and required", () => {
    const { container } = render(template({ disabled: true, required: true }));

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const group = container.querySelector("[data-disabled]");
    expect(group).toBeInTheDocument();
  });

  it("range selector with required shows asterisk on the label", () => {
    const { container } = render(
      <DateField
        rangeSelector
        value={null}
        label="Range"
        required
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    // The internal Label renders " *" when required; the asterisk is the
    // user-visible signal that the prop actually applied to the range
    // variant.
    expect(container).toHaveTextContent(/\*/);
  });

  it("range selector with subgrid and error", () => {
    const { container: _c2 } = render(
      <DateField
        rangeSelector
        value={null}
        label="Range"
        subgrid
        error="Range is invalid"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );
    expect(screen.getByText("Range is invalid")).toBeInTheDocument();
  });

  it("range selector with no helperText and no error shows no description", () => {
    const { container } = render(
      <DateField
        rangeSelector
        value={null}
        label="Range"
        calendarButtonLabel="Calendar"
        previousMonthLabel="Previous month"
        nextMonthLabel="Next month"
        timeZone="UTC"
      />
    );

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const describedBy = container.querySelector("[aria-describedby]");
    expect(describedBy).not.toBeInTheDocument();
  });

  // These edge cases exist to exercise single branches of the
  // createIsDateUnavailable / firstDayOfWeek plumbing. They only need to
  // prove the branch mounts cleanly — use the explicit `.not.toThrow()`
  // pattern so the intent matches the pattern at the top of the file.
  it.each([
    {
      label: "minValue only",
      props: { minValue: "2024-06-01", maxValue: undefined, value: null },
    },
    {
      label: "maxValue only",
      props: { minValue: undefined, maxValue: "2024-06-30", value: null },
    },
    {
      label: "firstDayOfWeek",
      props: {
        firstDayOfWeek: "mon" as DateFieldProps["firstDayOfWeek"],
        value: null,
      },
    },
  ])("mounts with $label without crashing", ({ props }) => {
    expect(() => render(template(props))).not.toThrow();
    expect(screen.getByRole("group")).toBeInTheDocument();
  });
});
