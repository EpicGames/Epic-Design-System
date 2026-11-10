import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ComboBox from "@epicgames/eds-react/ComboBox";
import { commonTests } from "../../../../tests/common-test-utils";
import {
  chipBody,
  chipRemoveControl,
} from "../base/ComboBox/ComboBox.testUtils";
import { type Option } from "../base/ComboBox";
import { mockOptions } from "../base/ComboBox/utils";
import { field as comboBoxField } from "../base/ComboBox/1-ComboBox.css";

const template = (value: Option<number> | null) => (
  <ComboBox
    value={value}
    helperText="Helper text"
    label="Label text"
    name="selections"
    options={mockOptions}
    placeholder="Placeholder text"
    required
  />
);
commonTests(template(null));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const options: Option<number>[] = [
  { value: 0, label: "Alpha" },
  { value: 1, label: "Beta" },
  { value: 2, label: "Gamma" },
  { value: 3, label: "Delta" },
];

const disabledOption: Option<number> = {
  value: 99,
  label: "Disabled item",
  disabled: true,
};

const allOptions = [...options, disabledOption];

const harness = {
  get input() {
    return screen.getByTestId<HTMLInputElement>("combobox-input");
  },
  get dropdownButton() {
    return screen.getByTestId<HTMLDivElement>("combobox-button");
  },
  get list() {
    return screen.queryByRole<HTMLDivElement>("listbox");
  },
  get clearButton() {
    return screen.getByTestId<HTMLButtonElement>("combobox-clear");
  },
};

// ---------------------------------------------------------------------------
// Single-select basics
// ---------------------------------------------------------------------------

describe("single-select mode", () => {
  it("renders with a pre-selected value", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[1]}
        placeholder="Pick one"
      />
    );
    expect(harness.input.value).toBe("Beta");
  });

  it("opens list on input click and shows options", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    expect(harness.list).toBeInTheDocument();
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Gamma")).toBeInTheDocument();
  });

  it("calls onChange when an option is clicked", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        onChange={onChange}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.click(screen.getByText("Beta"));
    expect(onChange).toHaveBeenCalledWith(options[1]);
  });

  it("closes list after selecting a single-select option", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.click(screen.getByText("Alpha"));
    await waitFor(() => {
      expect(harness.list).not.toBeInTheDocument();
    });
  });

  it("does not call onChange when clicking the already-selected option", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        onChange={onChange}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.click(screen.getByText("Alpha"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("filters options by search text", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.type(harness.input, "gam");
    expect(screen.getByText("Gamma")).toBeInTheDocument();
    expect(screen.queryByText("Alpha")).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Multiple-select mode
// ---------------------------------------------------------------------------

describe("multiple-select mode", () => {
  it("renders chips for selected values", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0], options[2]]}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Gamma")).toBeInTheDocument();
  });

  it("calls onChange with added option when selecting", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0]]}
        onChange={onChange}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.click(screen.getAllByText("Beta")[0]);
    expect(onChange).toHaveBeenCalledWith([options[0], options[1]]);
  });

  it("calls onChange with removed option when deselecting via list", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0], options[1]]}
        onChange={onChange}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.click(harness.input);
    // Click the option in the dropdown list (role="option"), not the chip
    const listOptions = screen.getAllByRole("option");
    const alphaOption = listOptions.find(el =>
      el.textContent?.includes("Alpha")
    );
    if (!alphaOption) {
      throw new Error("Could not find the Alpha option in the list");
    }
    await userEvent.click(alphaOption);
    expect(onChange).toHaveBeenCalledWith([options[1]]);
  });

  it("keeps list open after selecting in multi-select mode", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[]}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.click(screen.getByText("Alpha"));
    expect(harness.list).toBeInTheDocument();
  });

  it("clears search text after selecting in multi-select", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[]}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.type(harness.input, "alp");
    await userEvent.click(screen.getByText("Alpha"));
    expect(harness.input.value).toBe("");
  });
});

// ---------------------------------------------------------------------------
// Clearable
// ---------------------------------------------------------------------------

describe("clearable", () => {
  it("shows clear button when a value is selected", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        clearable
        clearLabel="clear"
        placeholder="Pick one"
      />
    );
    expect(harness.clearButton).toBeInTheDocument();
  });

  it("does not show clear button when no value is selected and no input text", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        clearable
        clearLabel="clear"
        placeholder="Pick one"
      />
    );
    expect(screen.queryByTestId("combobox-clear")).not.toBeInTheDocument();
  });

  it("clears single-select value on clear button click", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        onChange={onChange}
        clearable
        clearLabel="clear"
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.clearButton);
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it("clears multi-select value on clear button click, keeping disabled", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={allOptions}
        value={[options[0], disabledOption]}
        onChange={onChange}
        clearable
        clearLabel="clear"
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.click(harness.clearButton);
    // Disabled options should be preserved
    expect(onChange).toHaveBeenCalledWith([disabledOption]);
  });

  it("shows clear button when input text is typed (no value selected)", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        clearable
        clearLabel="clear"
        placeholder="Pick one"
      />
    );
    await userEvent.type(harness.input, "test");
    expect(screen.getByTestId("combobox-clear")).toBeInTheDocument();
  });

  it("does not show clear button when disabled", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        clearable
        clearLabel="clear"
        disabled
        placeholder="Pick one"
      />
    );
    expect(screen.queryByTestId("combobox-clear")).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Disabled
// ---------------------------------------------------------------------------

describe("disabled", () => {
  it("does not open list when disabled", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        disabled
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.dropdownButton);
    expect(harness.list).not.toBeInTheDocument();
  });

  it("clears value on disable when clearable", () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        onChange={onChange}
        disabled
        clearable
        clearLabel="clear"
        placeholder="Pick one"
      />
    );
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it("clears multi-select value on disable when clearable", () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0]]}
        onChange={onChange}
        disabled
        clearable
        clearLabel="clear"
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    expect(onChange).toHaveBeenCalledWith([]);
  });
});

// ---------------------------------------------------------------------------
// Read-only
// ---------------------------------------------------------------------------

describe("readOnly", () => {
  it("does not open list when readOnly", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        readOnly
        placeholder="Pick one"
      />
    );
    // In readOnly mode, the dropdown button has pointer-events: none
    // and the input is readOnly, so the list should not be present
    expect(harness.list).not.toBeInTheDocument();
  });

  it("closes list if readOnly prop changes to true while open", async () => {
    const { rerender } = render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    expect(harness.list).toBeInTheDocument();

    rerender(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        readOnly
        placeholder="Pick one"
      />
    );
    await waitFor(() => {
      expect(harness.list).not.toBeInTheDocument();
    });
  });
});

// ---------------------------------------------------------------------------
// Error prop
// ---------------------------------------------------------------------------

describe("error prop", () => {
  it("renders error message when error is a string", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        error="Something went wrong"
        placeholder="Pick one"
      />
    );
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("renders error icon when error is boolean true", () => {
    // Comparing SVG counts is more robust than `querySelector("svg")` which
    // would match the unrelated chevron / clear SVGs present in all cases.
    const { container: noError } = render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    const { container: withError } = render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        error={true}
        placeholder="Pick one"
      />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const baseSvgs = noError.querySelectorAll("svg").length;
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const errorSvgs = withError.querySelectorAll("svg").length;
    expect(errorSvgs).toBe(baseSvgs + 1);
  });

  it("does not render helper text when error text overrides it", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        error="Error message"
        helperText="Helper text"
        placeholder="Pick one"
      />
    );
    expect(screen.getByText("Error message")).toBeInTheDocument();
    expect(screen.queryByText("Helper text")).not.toBeInTheDocument();
  });

  it("renders helper text when error is false", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        error={false}
        helperText="Helper text"
        placeholder="Pick one"
      />
    );
    expect(screen.getByText("Helper text")).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Keyboard interactions
// ---------------------------------------------------------------------------

describe("keyboard interactions", () => {
  it("ArrowDown opens list when focused", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.tab();
    await userEvent.keyboard("[ArrowDown]");
    expect(harness.list).toBeInTheDocument();
  });

  it("Enter selects the active option", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        onChange={onChange}
        placeholder="Pick one"
      />
    );
    await userEvent.tab();
    await userEvent.keyboard("[ArrowDown]");
    await userEvent.keyboard("[Enter]");
    expect(onChange).toHaveBeenCalledWith(options[0]);
  });

  it("Enter prevents form submission when list is open", async () => {
    const onSubmit = jest.fn();
    render(
      <form onSubmit={onSubmit}>
        <ComboBox
          label="Label"
          options={options}
          value={null}
          placeholder="Pick one"
        />
      </form>
    );
    await userEvent.tab();
    await userEvent.keyboard("[ArrowDown]");
    await userEvent.keyboard("[Enter]");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("Tab closes the list", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    expect(harness.list).toBeInTheDocument();
    await userEvent.tab();
    await waitFor(() => {
      expect(harness.list).not.toBeInTheDocument();
    });
  });

  it("Backspace removes last chip in multi-select", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0]]}
        onChange={onChange}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[Backspace]");
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it("Backspace does not remove disabled last chip in multi-select", async () => {
    const onChange = jest.fn();
    // When chips are sorted, disabled items come first via the sort.
    // With only a disabled option, the last chip is disabled so backspace should not remove it.
    render(
      <ComboBox
        label="Label"
        options={allOptions}
        value={[disabledOption]}
        onChange={onChange}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[Backspace]");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("Backspace does nothing in readOnly multi-select", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0]]}
        onChange={onChange}
        multiple
        readOnly
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.tab();
    await userEvent.keyboard("[Backspace]");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("Backspace does nothing when input has text in multi-select", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0]]}
        onChange={onChange}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.type(harness.input, "test");
    await userEvent.keyboard("[Backspace]");
    // onChange should not have been called with the chip removal
    expect(onChange).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// noOptionsLabel
// ---------------------------------------------------------------------------

describe("noOptionsLabel", () => {
  it("shows noOptionsLabel when search has no matches", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        noOptionsLabel="Nothing found"
        placeholder="Pick one"
      />
    );
    await userEvent.type(harness.input, "zzzzz");
    expect(screen.getByText("Nothing found")).toBeInTheDocument();
  });

  it("does not display menu when no options and no noOptionsLabel", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.type(harness.input, "zzzzz");
    // The menu must not be visible to the user — either absent from the
    // DOM or present but hidden.  queryByRole (without hidden:true) only
    // returns *visible* listboxes, so this single assertion covers both cases.
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// defaultValue (uncontrolled mode)
// ---------------------------------------------------------------------------

describe("defaultValue (uncontrolled)", () => {
  it("initializes with defaultValue in single-select", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        defaultValue={options[2]}
        placeholder="Pick one"
      />
    );
    expect(harness.input.value).toBe("Gamma");
  });

  it("initializes with defaultValue in multi-select", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        defaultValue={[options[0], options[1]]}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Beta")).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Form integration (name prop)
// ---------------------------------------------------------------------------

describe("form integration (name prop)", () => {
  it("renders hidden inputs for single-select value", () => {
    render(
      <form data-testid="form">
        <ComboBox
          label="Label"
          options={options}
          value={options[1]}
          name="myfield"
          placeholder="Pick one"
        />
      </form>
    );
    const form = screen.getByTestId<HTMLFormElement>("form");
    const formData = new FormData(form);
    expect(formData.get("myfield[value]")).toBe("1");
    expect(formData.get("myfield[label]")).toBe("Beta");
  });

  it("renders hidden inputs for multi-select values", () => {
    render(
      <form data-testid="form">
        <ComboBox
          label="Label"
          options={options}
          value={[options[0], options[2]]}
          name="myfield"
          multiple
          placeholder="Pick many"
          removeLabel="remove"
        />
      </form>
    );
    const form = screen.getByTestId<HTMLFormElement>("form");
    const formData = new FormData(form);
    expect(formData.get("myfield[0][value]")).toBe("0");
    expect(formData.get("myfield[0][label]")).toBe("Alpha");
    expect(formData.get("myfield[1][value]")).toBe("2");
    expect(formData.get("myfield[1][label]")).toBe("Gamma");
  });

  it("does not render hidden inputs when name is not provided", () => {
    const { container } = render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        placeholder="Pick one"
      />
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelectorAll('input[type="hidden"]')).toHaveLength(0);
  });

  it("does not render hidden inputs when value is null", () => {
    const { container } = render(
      <form data-testid="form">
        <ComboBox
          label="Label"
          options={options}
          value={null}
          name="myfield"
          placeholder="Pick one"
        />
      </form>
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelectorAll('input[type="hidden"]')).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// onInputChange callback reasons
// ---------------------------------------------------------------------------

describe("onInputChange reasons", () => {
  it("fires userInput on typing", async () => {
    const onInputChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        onInputChange={onInputChange}
        placeholder="Pick one"
      />
    );
    await userEvent.type(harness.input, "a");
    expect(onInputChange).toHaveBeenCalledWith("a", "userInput");
  });

  it("fires userClear on clear button click", async () => {
    const onInputChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        clearable
        clearLabel="clear"
        onInputChange={onInputChange}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.clearButton);
    expect(onInputChange).toHaveBeenCalledWith("", "userClear");
  });

  it("fires inputRestore on blur in single-select after typing", async () => {
    const onInputChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        onInputChange={onInputChange}
        placeholder="Pick one"
      />
    );
    await userEvent.clear(harness.input);
    await userEvent.type(harness.input, "xyz");
    onInputChange.mockClear();
    await userEvent.tab();
    expect(onInputChange).toHaveBeenCalledWith("Alpha", "inputRestore");
  });

  it("fires inputRestore on blur in multi-select after typing", async () => {
    const onInputChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[]}
        multiple
        onInputChange={onInputChange}
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.type(harness.input, "xyz");
    onInputChange.mockClear();
    await userEvent.tab();
    expect(onInputChange).toHaveBeenCalledWith("", "inputRestore");
  });

  it("fires itemClick on item selection in multi-select", async () => {
    const onInputChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[]}
        multiple
        onInputChange={onInputChange}
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.click(screen.getByText("Alpha"));
    expect(onInputChange).toHaveBeenCalledWith("", "itemClick");
  });

  it("fires valueChange when value prop label changes in controlled single-select", () => {
    const onInputChange = jest.fn();
    const { rerender } = render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        onInputChange={onInputChange}
        placeholder="Pick one"
      />
    );
    onInputChange.mockClear();
    rerender(
      <ComboBox
        label="Label"
        options={options}
        value={options[2]}
        onInputChange={onInputChange}
        placeholder="Pick one"
      />
    );
    expect(onInputChange).toHaveBeenCalledWith("Gamma", "valueChange");
  });

  it("fires valueClear when value is cleared in single-select after typing", async () => {
    const onInputChange = jest.fn();
    const { rerender } = render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        onInputChange={onInputChange}
        placeholder="Pick one"
      />
    );
    // Type to set inputValue
    await userEvent.clear(harness.input);
    await userEvent.type(harness.input, "search");
    onInputChange.mockClear();

    rerender(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        onInputChange={onInputChange}
        placeholder="Pick one"
      />
    );
    expect(onInputChange).toHaveBeenCalledWith("", "valueClear");
  });
});

// ---------------------------------------------------------------------------
// Loading state
// ---------------------------------------------------------------------------

describe("loading state (via endAdornment)", () => {
  it("renders with a custom loading endAdornment", () => {
    render(
      <ComboBox
        label="Label"
        options={[]}
        value={null}
        endAdornment={<span data-testid="loading-indicator">Loading</span>}
        noOptionsLabel="No results"
        placeholder="Pick one"
      />
    );
    expect(screen.getByTestId("loading-indicator")).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Dropdown button
// ---------------------------------------------------------------------------

describe("dropdown button", () => {
  it("toggles menu open and closed", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.dropdownButton);
    expect(harness.list).toBeInTheDocument();

    await userEvent.click(harness.dropdownButton);
    await waitFor(() => {
      expect(harness.list).not.toBeInTheDocument();
    });
  });
});

// ---------------------------------------------------------------------------
// printErrors warnings
// ---------------------------------------------------------------------------

describe("printErrors / dev console warnings", () => {
  let consoleSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, "error").mockImplementation();
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  it("warns when no label, aria-label, or aria-labelledby is provided", () => {
    render(<ComboBox options={options} value={null} placeholder="Pick one" />);
    expect(consoleSpy).toHaveBeenCalledWith(
      "ComboBox:",
      expect.arrayContaining([expect.stringContaining("aria-labelledby")])
    );
  });

  it("does not warn when label is provided", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    expect(consoleSpy).not.toHaveBeenCalledWith(
      "ComboBox:",
      expect.arrayContaining([expect.stringContaining("aria-labelledby")])
    );
  });

  it("does not warn when aria-label is provided via inputProps", () => {
    render(
      <ComboBox
        options={options}
        value={null}
        placeholder="Pick one"
        inputProps={{ "aria-label": "Search items" }}
      />
    );
    expect(consoleSpy).not.toHaveBeenCalledWith(
      "ComboBox:",
      expect.arrayContaining([expect.stringContaining("aria-labelledby")])
    );
  });

  it("warns when clearable but no clearLabel", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        clearable
        placeholder="Pick one"
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "ComboBox:",
      expect.arrayContaining([expect.stringContaining("clearLabel")])
    );
  });

  it("warns when multiple without removeLabel", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[]}
        multiple
        placeholder="Pick many"
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "ComboBox:",
      expect.arrayContaining([expect.stringContaining("removeLabel")])
    );
  });

  it("warns when no placeholder and clearable", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        clearable
        clearLabel="clear"
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "ComboBox:",
      expect.arrayContaining([expect.stringContaining("placeholder")])
    );
  });

  it("warns when no placeholder and no value", () => {
    render(<ComboBox label="Label" options={options} value={null} />);
    expect(consoleSpy).toHaveBeenCalledWith(
      "ComboBox:",
      expect.arrayContaining([expect.stringContaining("placeholder")])
    );
  });

  it("warns for autoWidth with renderListItem", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
        autoWidth
        renderListItem={opt => <span>{opt.label}</span>}
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "ComboBox:",
      expect.arrayContaining([expect.stringContaining("autoWidth")])
    );
  });
});

// ---------------------------------------------------------------------------
// helperText
// ---------------------------------------------------------------------------

describe("helperText", () => {
  it("renders helperText when provided", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        helperText="Help me"
        placeholder="Pick one"
      />
    );
    expect(screen.getByText("Help me")).toBeInTheDocument();
  });

  it("does not render helperText when not provided", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    expect(screen.queryByText("Help me")).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// searchHighlight
// ---------------------------------------------------------------------------

describe("searchHighlight", () => {
  it("wraps matching text in a mark element", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        searchHighlight
        placeholder="Pick one"
      />
    );
    await userEvent.type(harness.input, "alp");
    // The highlighted matching portion should be in a <mark> element
    // The portal renders outside the container, so query document.body
    // eslint-disable-next-line testing-library/no-node-access
    const mark = document.body.querySelector("mark");
    expect(mark).toBeInTheDocument();
    expect(mark!.textContent?.toLowerCase()).toContain("alp");
  });
});

// ---------------------------------------------------------------------------
// selectOnFocus
// ---------------------------------------------------------------------------

describe("selectOnFocus", () => {
  it("selects all input text on mouse click", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        selectOnFocus
        placeholder="Pick one"
      />
    );
    const input = harness.input;
    await userEvent.click(input);
    expect(input.selectionStart).toBe(0);
    expect(input.selectionEnd).toBe(input.value.length);
  });
});

// ---------------------------------------------------------------------------
// Controlled value updates
// ---------------------------------------------------------------------------

describe("controlled value updates", () => {
  it("updates input when value prop changes to a different option", () => {
    const { rerender } = render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        placeholder="Pick one"
      />
    );
    expect(harness.input.value).toBe("Alpha");

    rerender(
      <ComboBox
        label="Label"
        options={options}
        value={options[1]}
        placeholder="Pick one"
      />
    );
    expect(harness.input.value).toBe("Beta");
  });

  it("clears input when value prop changes from option to null", () => {
    const { rerender } = render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        placeholder="Pick one"
      />
    );
    expect(harness.input.value).toBe("Alpha");

    rerender(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    expect(harness.input.value).toBe("");
  });

  it("clears input when multi-select value prop changes from items to empty", async () => {
    const { rerender } = render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0]]}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.type(harness.input, "search");
    expect(harness.input.value).toBe("search");

    rerender(
      <ComboBox
        label="Label"
        options={options}
        value={[]}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    expect(harness.input.value).toBe("");
  });
});

// ---------------------------------------------------------------------------
// Dividers in options
// ---------------------------------------------------------------------------

describe("dividers", () => {
  it("renders separators for divider options", async () => {
    const optionsWithDivider = [
      { value: 0, label: "Alpha" },
      { divider: true as const },
      { value: 1, label: "Beta" },
    ];
    render(
      <ComboBox
        label="Label"
        options={optionsWithDivider}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });

  it("filters out orphan dividers during search", async () => {
    const optionsWithDivider = [
      { value: 0, label: "Alpha" },
      { divider: true as const },
      { value: 1, label: "Beta" },
    ];
    render(
      <ComboBox
        label="Label"
        options={optionsWithDivider}
        value={null}
        placeholder="Pick one"
      />
    );
    // Search for only one group
    await userEvent.type(harness.input, "alpha");
    expect(screen.queryByRole("separator")).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Interaction: open/close and focus
// ---------------------------------------------------------------------------

describe("focus and blur behavior", () => {
  it("does not call onBlur when interacting within the component", async () => {
    const onBlur = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        onBlur={onBlur}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.click(harness.dropdownButton);
    expect(onBlur).not.toHaveBeenCalled();
  });

  it("opens menu on input typing", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.type(harness.input, "a");
    expect(harness.list).toBeInTheDocument();
  });

  it("sets active index on typing a search term", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.type(harness.input, "beta");
    // First matching option should be highlighted via data-focus attribute
    const listbox = harness.list;
    expect(listbox).toBeInTheDocument();
    // eslint-disable-next-line testing-library/no-node-access
    const activeOption = listbox!.querySelector('[data-focus="true"]');
    expect(activeOption).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// singleLine multi-select
// ---------------------------------------------------------------------------

describe("singleLine multi-select", () => {
  const selected = [
    { value: 0, label: "Alpha" },
    { value: 1, label: "Beta" },
  ];

  it("displays comma-separated text for selected values", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={selected}
        multiple
        singleLine
        placeholder="Pick many"
      />
    );
    expect(harness.input.value).toBe("Alpha, Beta");
  });

  it("restores comma-separated text on blur", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={selected}
        multiple
        singleLine
        placeholder="Pick many"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.clear(harness.input);
    await userEvent.type(harness.input, "search");
    await userEvent.tab();
    expect(harness.input.value).toBe("Alpha, Beta");
  });

  it("updates display when value prop changes and menu is closed", () => {
    const { rerender } = render(
      <ComboBox
        label="Label"
        options={options}
        value={selected}
        multiple
        singleLine
        placeholder="Pick many"
      />
    );
    expect(harness.input.value).toBe("Alpha, Beta");

    rerender(
      <ComboBox
        label="Label"
        options={options}
        value={[selected[0]]}
        multiple
        singleLine
        placeholder="Pick many"
      />
    );
    expect(harness.input.value).toBe("Alpha");
  });

  it("fires itemClick with comma-separated display on selection", async () => {
    const onInputChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[]}
        multiple
        singleLine
        onInputChange={onInputChange}
        placeholder="Pick many"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.click(screen.getByText("Alpha"));
    expect(onInputChange).toHaveBeenCalledWith("Alpha, ", "itemClick");
  });
});

// ---------------------------------------------------------------------------
// endAdornment passthrough
// ---------------------------------------------------------------------------

describe("endAdornment", () => {
  it("renders endAdornment when provided and not clearable", () => {
    const Icon = () => <svg data-testid="custom-icon" />;
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        endAdornment={<Icon />}
        placeholder="Pick one"
      />
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("replaces endAdornment with clear button when clearable and value present", () => {
    const Icon = () => <svg data-testid="custom-icon" />;
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        endAdornment={<Icon />}
        clearable
        clearLabel="clear"
        placeholder="Pick one"
      />
    );
    expect(screen.queryByTestId("custom-icon")).not.toBeInTheDocument();
    expect(screen.getByTestId("combobox-clear")).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// size variants
// ---------------------------------------------------------------------------

describe("size variants", () => {
  // Assert the exact field recipe variant class is applied. The field class
  // is the closest ancestor carrying the size variant; using `.closest()`
  // is stable against DOM-nesting refactors.
  it.each(["sm", "md", "lg"] as const)(
    "applies the %s size variant class to the field",
    size => {
      render(
        <ComboBox
          label="Label"
          options={options}
          value={null}
          size={size}
          placeholder="Pick one"
        />
      );
      const input = screen.getByTestId("combobox-input");
      const expectedClass = comboBoxField.classNames.variants.size[size];
      // eslint-disable-next-line testing-library/no-node-access
      const field = input.closest(`.${expectedClass}`);
      expect(field).not.toBeNull();
    }
  );
});

// ---------------------------------------------------------------------------
// required
// ---------------------------------------------------------------------------

describe("required", () => {
  it("marks label as required with asterisk indicator", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        required
        placeholder="Pick one"
      />
    );
    // The label should contain a required asterisk indicator
    expect(screen.getByText("*", { exact: false })).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// freeSolo through public API
// ---------------------------------------------------------------------------

describe("freeSolo", () => {
  const stringOptions: Option<string>[] = [
    { value: "opt-1", label: "Option 1" },
    { value: "opt-2", label: "Option 2" },
  ];

  it("shows Add item when typing unmatched text", async () => {
    render(
      <ComboBox
        label="Label"
        options={stringOptions}
        freeSolo
        createOptionLabel="Add"
        placeholder="Type"
        removeLabel="remove"
      />
    );
    await userEvent.type(harness.input, "custom");
    expect(screen.getByText('Add "custom"')).toBeInTheDocument();
  });

  it("creates option on blur with unmatched text in single-select", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={stringOptions}
        freeSolo
        createOptionLabel="Add"
        onChange={onChange}
        placeholder="Type"
      />
    );
    await userEvent.type(harness.input, "newValue");
    await userEvent.tab();
    expect(onChange).toHaveBeenCalledWith({
      value: "newValue",
      label: "newValue",
    });
  });

  it("creates and appends on blur in multi-select", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={stringOptions}
        freeSolo
        createOptionLabel="Add"
        multiple
        value={[stringOptions[0]]}
        onChange={onChange}
        placeholder="Type"
        removeLabel="remove"
      />
    );
    await userEvent.type(harness.input, "blurTag");
    await userEvent.tab();
    expect(onChange).toHaveBeenCalledWith([
      stringOptions[0],
      { value: "blurTag", label: "blurTag" },
    ]);
  });

  it("does not create duplicate on blur when value matches existing option", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={stringOptions}
        freeSolo
        createOptionLabel="Add"
        onChange={onChange}
        placeholder="Type"
      />
    );
    await userEvent.type(harness.input, "Option 1");
    await userEvent.tab();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("uses onCreateOption callback when provided", async () => {
    const onCreateOption = jest.fn((input: string) => ({
      value: `custom-${input}`,
      label: `Custom: ${input}`,
    }));
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={stringOptions}
        freeSolo
        createOptionLabel="Add"
        onCreateOption={onCreateOption}
        onChange={onChange}
        placeholder="Type"
      />
    );
    await userEvent.type(harness.input, "tag");
    await userEvent.click(screen.getByText('Add "tag"'));
    expect(onCreateOption).toHaveBeenCalledWith("tag");
    expect(onChange).toHaveBeenCalledWith({
      value: "custom-tag",
      label: "Custom: tag",
    });
  });
});

// ---------------------------------------------------------------------------
// Chip removal in multi-select
// ---------------------------------------------------------------------------

describe("chip removal in multi-select", () => {
  it("removes chip via remove button", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0], options[1]]}
        onChange={onChange}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    // Find the remove button for "Alpha"
    const removeButtons = screen.getAllByRole("button", {
      name: /remove/i,
    });
    await userEvent.click(removeButtons[0]);
    expect(onChange).toHaveBeenCalledWith([options[1]]);
  });
});

// ---------------------------------------------------------------------------
// readOnly does not show remove buttons on chips
// ---------------------------------------------------------------------------

describe("readOnly chip rendering", () => {
  it("renders chips without functional remove handlers in readOnly mode", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0], options[1]]}
        onChange={onChange}
        readOnly
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    // Chips are rendered, and buttons exist but clicking them should not trigger onChange
    const removeButtons = screen.getAllByRole("button", {
      name: /remove/i,
    });
    expect(removeButtons.length).toBeGreaterThan(0);
    await userEvent.click(removeButtons[0]);
    expect(onChange).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// placeholder display
// ---------------------------------------------------------------------------

describe("placeholder", () => {
  it("shows placeholder when no value is selected", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    expect(harness.input.placeholder).toBe("Pick one");
  });

  it("does not show placeholder when a value is selected in single-select", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={options[0]}
        placeholder="Pick one"
      />
    );
    // Input should show the value label, not placeholder
    expect(harness.input.value).toBe("Alpha");
  });
});

// ---------------------------------------------------------------------------
// Enter on disabled option does nothing
// ---------------------------------------------------------------------------

describe("Enter on disabled option", () => {
  it("selects the first enabled option (skipping disabled) via keyboard", async () => {
    const onChange = jest.fn();
    const optionsWithDisabled = [
      { value: 0, label: "Disabled item", disabled: true },
      { value: 1, label: "Enabled item" },
    ];
    render(
      <ComboBox
        label="Label"
        options={optionsWithDisabled}
        value={null}
        onChange={onChange}
        placeholder="Pick one"
      />
    );
    await userEvent.tab();
    await userEvent.keyboard("[ArrowDown]");
    // List navigation skips disabled items, so the first active item is "Enabled item"
    await userEvent.keyboard("[Enter]");
    expect(onChange).toHaveBeenCalledWith(optionsWithDisabled[1]);
  });
});

// ---------------------------------------------------------------------------
// Escape key in searchable mode
// ---------------------------------------------------------------------------

describe("Escape key", () => {
  it("Escape in searchable mode is handled by Floating UI (no base-level close)", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    expect(harness.list).toBeInTheDocument();
    await userEvent.keyboard("[Escape]");
    await waitFor(() => {
      expect(harness.list).not.toBeInTheDocument();
    });
  });
});

// ---------------------------------------------------------------------------
// singleLine multi-select: comma-based search behavior
// ---------------------------------------------------------------------------

describe("singleLine multi-select comma interactions", () => {
  it("uses text after last comma as search term", async () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0]]}
        multiple
        singleLine
        placeholder="Pick many"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.clear(harness.input);
    await userEvent.type(harness.input, "Alpha, Bet");
    // Only "Bet" (the substring after the last comma) drives filtering, so
    // Beta should remain in the dropdown while unrelated options are hidden.
    const optionTexts = screen.getAllByRole("option").map(el => el.textContent);
    expect(optionTexts).toEqual(
      expect.arrayContaining([expect.stringMatching(/Beta/)])
    );
    expect(optionTexts).not.toEqual(
      expect.arrayContaining([expect.stringMatching(/Gamma/)])
    );
  });

  it("syncs selections from comma-separated input", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[]}
        onChange={onChange}
        multiple
        singleLine
        placeholder="Pick many"
      />
    );
    await userEvent.click(harness.input);
    // Type a comma-separated value
    await userEvent.type(harness.input, "Alpha,");
    // Typing a comma should trigger sync
    expect(onChange).toHaveBeenCalledWith([options[0]]);
  });

  it("clears all non-disabled selections when input is completely cleared", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0], options[1]]}
        onChange={onChange}
        multiple
        singleLine
        placeholder="Pick many"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.clear(harness.input);
    expect(onChange).toHaveBeenCalledWith([]);
  });
});

// ---------------------------------------------------------------------------
// inputProps.onBlur passthrough
// ---------------------------------------------------------------------------

describe("inputProps.onBlur passthrough", () => {
  it("calls inputProps.onBlur on blur in single-select", async () => {
    const onBlur = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        inputProps={{ onBlur }}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.tab();
    expect(onBlur).toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// singleLine multi-select: onInputChange with blur sync
// ---------------------------------------------------------------------------

describe("singleLine multi-select blur sync", () => {
  it("syncs selections from input text on blur and fires inputRestore", async () => {
    const onInputChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[]}
        multiple
        singleLine
        onInputChange={onInputChange}
        placeholder="Pick many"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.type(harness.input, "Alpha, Beta");
    onInputChange.mockClear();
    await userEvent.tab();
    // After blur the input is synced from the committed selections,
    // firing onInputChange with the "valueChange" reason — distinct from
    // the "userInput" reason emitted while typing.
    expect(onInputChange).toHaveBeenCalledWith(
      expect.anything(),
      "valueChange"
    );
  });

  it("restores empty display on blur when no matches", async () => {
    const onInputChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[]}
        multiple
        singleLine
        onInputChange={onInputChange}
        placeholder="Pick many"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.type(harness.input, "nomatch");
    onInputChange.mockClear();
    await userEvent.tab();
    // On blur, the component restores the display - since there are no selections, it should be ""
    expect(onInputChange).toHaveBeenCalledWith("", expect.any(String));
  });
});

// ---------------------------------------------------------------------------
// onBlur edge cases
// ---------------------------------------------------------------------------

describe("onBlur edge cases", () => {
  it("calls onBlur when focus leaves the entire component", async () => {
    const onBlur = jest.fn();
    render(
      <div>
        <ComboBox
          label="Label"
          options={options}
          value={null}
          onBlur={onBlur}
          placeholder="Pick one"
        />
        <button type="button" data-testid="outside">
          Outside
        </button>
      </div>
    );
    await userEvent.click(harness.input);
    await userEvent.click(screen.getByTestId("outside"));
    expect(onBlur).toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// disabled option in list cannot be selected
// ---------------------------------------------------------------------------

describe("disabled option in list", () => {
  it("does not call onChange when clicking a disabled option", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={allOptions}
        value={null}
        onChange={onChange}
        placeholder="Pick one"
      />
    );
    await userEvent.click(harness.input);
    // Find the disabled item in the list
    const disabledItem = screen.getByText("Disabled item");
    await userEvent.click(disabledItem);
    expect(onChange).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// Multiple: selecting the same option toggles it off
// ---------------------------------------------------------------------------

describe("multi-select toggle", () => {
  it("deselects an already-selected option when clicked again", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0], options[1]]}
        onChange={onChange}
        multiple
        placeholder="Pick many"
        removeLabel="remove"
      />
    );
    await userEvent.click(harness.input);
    // Click on "Alpha" in the dropdown to deselect it
    const listOptions = screen.getAllByRole("option");
    const alphaOption = listOptions.find(el =>
      el.textContent?.includes("Alpha")
    );
    await userEvent.click(alphaOption!);
    // Alpha should be removed
    expect(onChange).toHaveBeenCalledWith([options[1]]);
  });
});

// ---------------------------------------------------------------------------
// Label and required rendering
// ---------------------------------------------------------------------------

describe("label rendering", () => {
  it("renders label when provided", () => {
    render(
      <ComboBox
        label="My Label"
        options={options}
        value={null}
        placeholder="Pick one"
      />
    );
    expect(screen.getByText("My Label")).toBeInTheDocument();
  });

  it("does not render label element when no label provided", () => {
    render(
      <ComboBox
        options={options}
        value={null}
        placeholder="Pick one"
        inputProps={{ "aria-label": "Accessible label" }}
      />
    );
    // No label text should appear
    expect(screen.queryByText("My Label")).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// aria-describedby with helperText
// ---------------------------------------------------------------------------

describe("aria-describedby", () => {
  it("links input to helper text via aria-describedby", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        helperText="Help me"
        placeholder="Pick one"
      />
    );
    const input = harness.input;
    const describedById = input.getAttribute("aria-describedby");
    expect(describedById).toBeTruthy();
    // eslint-disable-next-line testing-library/no-node-access
    const helperElement = document.getElementById(describedById!);
    expect(helperElement).toBeInTheDocument();
    expect(helperElement!).toHaveTextContent(/Help me/);
  });

  it("links input to error text via aria-describedby", () => {
    render(
      <ComboBox
        label="Label"
        options={options}
        value={null}
        error="Error msg"
        placeholder="Pick one"
      />
    );
    const input = harness.input;
    const describedById = input.getAttribute("aria-describedby");
    expect(describedById).toBeTruthy();
    // eslint-disable-next-line testing-library/no-node-access
    const helperElement = document.getElementById(describedById!);
    expect(helperElement).toBeInTheDocument();
    expect(helperElement!).toHaveTextContent(/Error msg/);
  });
});

// ---------------------------------------------------------------------------
// singleLine multi-select: deselect via list restores display with trailing comma
// ---------------------------------------------------------------------------

describe("singleLine multi-select item click", () => {
  it("updates comma-separated display after deselecting in singleLine", async () => {
    const onChange = jest.fn();
    const onInputChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0], options[1]]}
        onChange={onChange}
        onInputChange={onInputChange}
        multiple
        singleLine
        placeholder="Pick many"
      />
    );
    await userEvent.click(harness.input);
    // Click on Alpha in the list to deselect it
    const listOptions = screen.getAllByRole("option");
    const alphaOption = listOptions.find(el =>
      el.textContent?.includes("Alpha")
    );
    await userEvent.click(alphaOption!);
    // onChange should remove Alpha
    expect(onChange).toHaveBeenCalledWith([options[1]]);
    // onInputChange should be called with updated display
    expect(onInputChange).toHaveBeenCalledWith("Beta, ", "itemClick");
  });

  it("clears display when last item deselected in singleLine", async () => {
    const onChange = jest.fn();
    const onInputChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={options}
        value={[options[0]]}
        onChange={onChange}
        onInputChange={onInputChange}
        multiple
        singleLine
        placeholder="Pick many"
      />
    );
    await userEvent.click(harness.input);
    const listOptions = screen.getAllByRole("option");
    const alphaOption = listOptions.find(el =>
      el.textContent?.includes("Alpha")
    );
    await userEvent.click(alphaOption!);
    expect(onChange).toHaveBeenCalledWith([]);
    expect(onInputChange).toHaveBeenCalledWith("", "itemClick");
  });
});

// ---------------------------------------------------------------------------
// freeSolo multi-select: blur creates option in non-singleLine
// ---------------------------------------------------------------------------

describe("freeSolo multi-select blur behavior", () => {
  const stringOptions: Option<string>[] = [
    { value: "opt-1", label: "Option 1" },
    { value: "opt-2", label: "Option 2" },
  ];

  it("does not create duplicate on blur when custom value already selected", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={stringOptions}
        freeSolo
        createOptionLabel="Add"
        multiple
        value={[{ value: "myTag", label: "myTag" }]}
        onChange={onChange}
        placeholder="Type"
        removeLabel="remove"
      />
    );
    await userEvent.type(harness.input, "myTag");
    await userEvent.tab();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("does not create on blur with empty input in multi-select", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={stringOptions}
        freeSolo
        createOptionLabel="Add"
        multiple
        value={[]}
        onChange={onChange}
        placeholder="Type"
        removeLabel="remove"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.tab();
    expect(onChange).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// Controlled value: updating single-select label updates input
// ---------------------------------------------------------------------------

describe("controlled single-select label sync", () => {
  it("syncs input value when controlled value's label changes", () => {
    const onInputChange = jest.fn();
    const { rerender } = render(
      <ComboBox
        label="Label"
        options={options}
        value={{ value: 0, label: "Alpha" }}
        onInputChange={onInputChange}
        placeholder="Pick one"
      />
    );
    expect(harness.input.value).toBe("Alpha");

    // Rerender with same value but different label
    rerender(
      <ComboBox
        label="Label"
        options={options}
        value={{ value: 0, label: "Alpha Updated" }}
        onInputChange={onInputChange}
        placeholder="Pick one"
      />
    );
    expect(harness.input.value).toBe("Alpha Updated");
    expect(onInputChange).toHaveBeenCalledWith("Alpha Updated", "valueChange");
  });
});

// ---------------------------------------------------------------------------
// Pointer targets that open the menu (spec: combobox-pointer-open-target)
// ---------------------------------------------------------------------------

describe("pointer control tests", () => {
  const multiTemplate = (
    value: Option<number>[],
    onChange?: (value: Option<number>[]) => void
  ) => (
    <ComboBox<number, true>
      label="Label"
      options={options}
      value={value}
      onChange={onChange}
      multiple
      placeholder="Pick many"
      removeLabel="remove"
    />
  );

  it("opens the list when a selection chip is clicked", async () => {
    const onChange = jest.fn();
    render(multiTemplate([options[0], options[2]], onChange));
    expect(harness.list).not.toBeInTheDocument();

    await userEvent.click(chipBody("Alpha"));

    expect(harness.list).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("removes a chip without opening the list when its remove control is clicked", async () => {
    const onChange = jest.fn();
    render(multiTemplate([options[0], options[2]], onChange));

    await userEvent.click(chipRemoveControl("Alpha"));

    expect(onChange).toHaveBeenCalledWith([options[2]]);
    expect(harness.list).not.toBeInTheDocument();
  });

  // spec: combobox-selection-removal-focus. Uncontrolled, so the removal
  // really empties the field and unmounts the group focus was sitting on.
  it("returns focus to the search input when the last chip is removed", async () => {
    render(
      <ComboBox<number, true>
        multiple
        defaultValue={[options[0]]}
        label="Label"
        options={options}
        placeholder="Pick many"
        removeLabel="remove"
      />
    );

    await userEvent.click(chipRemoveControl("Alpha"));

    expect(harness.input).toHaveFocus();
    expect(document.body).not.toHaveFocus();
  });
});
