import React from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { commonTests } from "../../../../../tests/common-test-utils";
import { themeVars } from "../../theme";
import { chipBody, chipRemoveControl } from "./ComboBox.testUtils";
import * as styles from "./1-ComboBox.css";
import { ComboBox, type ComboBoxProps, type Option } from ".";

const props: ComboBoxProps<number, false, true> = {
  value: null,
  helperText: "Helper text",
  label: "Label text",
  name: "selections",
  placeholder: "Placeholder text",
  options: [
    {
      label: "The cosmos awaits",
      value: 0,
    },
    {
      label:
        "As a patch of light Orion's sword the sky calls to us something incredible is waiting",
      value: 1,
    },
    {
      label: "Drake Equation bits of moving fluff",
      value: 2,
    },
    {
      label: "Number one the ash of stellar alchemy",
      value: 3,
    },
    {
      label: "Creatures of the cosmos",
      value: 4,
    },
    {
      label: "The ash of stellar alchemy",
      value: 5,
    },
    {
      label: "Kindling the energy hidden in matter",
      value: 6,
    },
    {
      label: "The universe vastness is bearable only through love",
      value: 7,
      disabled: true,
    },
  ],
  loadingLabel: "loading",
  noOptionsLabel: "no results",
};

const template: <IsMulti extends boolean = false>(
  props?: Partial<ComboBoxProps<number, IsMulti, true>>
) => React.ReactElement = function template<IsMulti extends boolean = false>({
  // @ts-expect-error Destructured default references the outer `props` const
  value = props.value,
  clearable = false,
  searchable = true,
  multiple,
  onInputChange,
  onChange,
  inputProps,
  startAdornment,
  endAdornment,
}: Partial<ComboBoxProps<number, IsMulti, true>> = {}) {
  return (
    <ComboBox
      value={value}
      multiple={multiple}
      clearable={clearable}
      noOptionsLabel="No results"
      helperText={props.helperText}
      label={props.label || "Label"}
      searchable={searchable}
      name={props.name}
      options={props.options}
      inputProps={inputProps}
      onChange={onChange}
      onInputChange={onInputChange}
      placeholder={props.placeholder}
      required
      endAdornment={endAdornment}
      startAdornment={startAdornment}
      clearLabel="clear"
      removeLabel="remove"
    />
  );
};

const harness = {
  get form() {
    return screen.getByTestId<HTMLFormElement>("form");
  },
  get input() {
    return screen.getByTestId<HTMLInputElement>("combobox-input");
  },
  get clearButton() {
    return screen.getByTestId<HTMLButtonElement>("combobox-clear");
  },
  get dropdownButton() {
    return screen.getByTestId<HTMLDivElement>("combobox-button");
  },
  get list() {
    return screen.queryByRole<HTMLDivElement>("listbox");
  },
  get option() {
    return screen.getByRole<HTMLFormElement>("option");
  },
};

commonTests(template());

describe("form tests", () => {
  it("single-select variant input has correct attributes", () => {
    const value = props.options[1];
    render(<form data-testid="form">{template({ value })}</form>);
    const formData = new FormData(harness.form);
    expect(formData.get(`${props.name}[value]`)).toEqual(String(value.value));
    expect(formData.get(`${props.name}[label]`)).toEqual(value.label);
  });
  it("multi-select variant inputs have correct attributes", () => {
    const values = [props.options[1], props.options[3], props.options[7]];
    render(
      <form data-testid="form">
        {template<true>({ value: values, multiple: true })}
      </form>
    );
    const formData = new FormData(harness.form);
    // after sort, the first item is disabled
    expect(formData.get(`${props.name}[0][value]`)).toEqual(
      String(values[0].value)
    );
    expect(formData.get(`${props.name}[1][value]`)).toEqual(
      String(values[1].value)
    );
    expect(formData.get(`${props.name}[1][label]`)).toEqual(values[1].label);
    expect(formData.get(`${props.name}[2][value]`)).toEqual(
      String(values[2].value)
    );
    expect(formData.get(`${props.name}[2][label]`)).toEqual(values[2].label);
  });
});

describe("focus management tests", () => {
  it("list is not opened by focusing searchable variant", async () => {
    render(template());

    await userEvent.tab();

    expect(harness.list).not.toBeInTheDocument();
  });
  it("list is not opened by focusing a not searchable variant", async () => {
    render(template({ searchable: false }));

    await userEvent.tab();

    expect(harness.list).not.toBeInTheDocument();
  });
});

describe("keyboard control tests", () => {
  it("list is opened with down arrow if focused", async () => {
    render(template());

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[ArrowDown]");

    expect(harness.list).toBeInTheDocument();
  });
  it("pressing enter inside list doesn't submit a form", async () => {
    const onSubmit = jest.fn();
    render(<form onSubmit={onSubmit}>{template()}</form>);

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[ArrowDown]");
    await userEvent.keyboard("[Enter]");

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("backspace removes the value", async () => {
    const onChange = jest.fn();
    render(
      template<true>({
        value: [props.options[0]],
        onChange,
        clearable: true,
        multiple: true,
      })
    );

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[Backspace]");

    expect(onChange).toHaveBeenCalledWith([]);
  });

  it("backspace does not remove disabled value", async () => {
    const onChange = jest.fn();
    render(
      template<true>({
        value: [props.options[7]],
        onChange,
        clearable: true,
        multiple: true,
      })
    );

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[Backspace]");

    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("click tests", () => {
  it("list is opened by clicking the dropdown button and onBlur is not called", async () => {
    const onBlur = jest.fn();
    render(template({ onBlur }));

    await userEvent.click(harness.dropdownButton);

    expect(harness.list).toBeInTheDocument();
    expect(onBlur).not.toHaveBeenCalled();
  });
  it("list is opened by clicking the input of a searchable variant and onBlur is not called", async () => {
    const onBlur = jest.fn();
    render(template({ onBlur }));

    await userEvent.click(harness.input);

    expect(harness.list).toBeInTheDocument();
    expect(onBlur).not.toHaveBeenCalled();
  });
  it("selectOnFocus selects all input text on click", async () => {
    render(
      <ComboBox
        label="Label"
        options={props.options}
        value={props.options[0]}
        selectOnFocus
        noOptionsLabel="No results"
      />
    );
    const input = harness.input;

    await userEvent.click(input);

    expect(input.selectionStart).toBe(0);
    expect(input.selectionEnd).toBe(input.value.length);
  });

  it("selectOnFocus does not re-select text when input is already focused", async () => {
    render(
      <ComboBox
        label="Label"
        options={props.options}
        value={props.options[0]}
        selectOnFocus
        noOptionsLabel="No results"
      />
    );
    const input = harness.input;

    // First click: should select all
    await userEvent.click(input);
    expect(input.selectionStart).toBe(0);
    expect(input.selectionEnd).toBe(input.value.length);

    // Second click on already-focused input: should NOT re-select all
    await userEvent.click(input);
    expect(
      input.selectionStart === 0 && input.selectionEnd === input.value.length
    ).toBe(false);
  });
});

describe("value and input tests", () => {
  it("input is cleared when value prop is cleared in single-select mode", () => {
    const { rerender } = render(template({ value: props.options[0] }));
    expect(harness.input.value).toBe(props.options[0].label);

    rerender(template({ value: null }));
    expect(harness.input.value).toBe("");
  });
  it("input is updated when value prop is updated in searchable single-select controlled mode", () => {
    const { rerender } = render(template({ value: props.options[0] }));
    expect(harness.input.value).toBe(props.options[0].label);

    rerender(template({ value: props.options[1] }));
    expect(harness.input.value).toBe(props.options[1].label);
  });
  it("input is cleared when value prop is cleared in multi-select mode", async () => {
    const { rerender } = render(
      template<true>({ value: [...props.options], multiple: true })
    );

    const value = "input value";
    await userEvent.type(harness.input, value);
    expect(harness.input.value).toBe(value);

    rerender(template({ value: [], multiple: true }));
    expect(harness.input.value).toBe("");
  });
  it("inputProps are passed to <input>", () => {
    const className = "inputProps-test";
    const ariaLabel = "inputProps-test-label";
    render(template({ inputProps: { className, "aria-label": ariaLabel } }));
    expect(harness.input).toHaveClass(className);
    expect(harness.input).toHaveAttribute("aria-label", ariaLabel);
  });
});

describe("onInputChange", () => {
  const onInputChange = jest.fn();

  afterEach(jest.clearAllMocks);

  it("calls on input change", async () => {
    render(template({ onInputChange }));

    const value = "0";
    await userEvent.type(harness.input, value);

    expect(onInputChange).toHaveBeenLastCalledWith(value, "userInput");
  });

  it("calls on clear button click if value is not present", async () => {
    render(template({ clearable: true, onInputChange }));

    await userEvent.type(harness.input, "0");
    await userEvent.click(harness.clearButton);

    expect(onInputChange).toHaveBeenLastCalledWith("", "userClear");
  });

  it("calls on clear button click if value is present", async () => {
    render(
      template({
        clearable: true,
        value: props.options[0],
        onInputChange,
      })
    );

    await userEvent.click(harness.clearButton);

    expect(onInputChange).toHaveBeenLastCalledWith("", "userClear");
  });

  it('single-select: fires "inputRestore" on blur after typing', async () => {
    render(template({ value: props.options[0], onInputChange }));

    await userEvent.clear(harness.input);
    await userEvent.type(harness.input, "xyz");
    onInputChange.mockClear();
    await userEvent.tab();

    expect(onInputChange).toHaveBeenCalledWith(
      props.options[0].label,
      "inputRestore"
    );
  });

  it("single-select: does NOT fire on blur when input already matches selected value", async () => {
    render(template({ value: props.options[0], onInputChange }));

    // Focus and blur without changing input
    await userEvent.click(harness.input);
    onInputChange.mockClear();
    await userEvent.tab();

    expect(onInputChange).not.toHaveBeenCalled();
  });

  it('single-select with no value: fires "inputRestore" with empty string after typing', async () => {
    render(template({ onInputChange }));

    await userEvent.type(harness.input, "xyz");
    onInputChange.mockClear();
    await userEvent.tab();

    expect(onInputChange).toHaveBeenCalledWith("", "inputRestore");
  });

  it('multi-select: fires "inputRestore" on blur when search text is present', async () => {
    render(template<true>({ multiple: true, value: [], onInputChange }));

    await userEvent.type(harness.input, "xyz");
    onInputChange.mockClear();
    await userEvent.tab();

    expect(onInputChange).toHaveBeenCalledWith("", "inputRestore");
  });

  it("multi-select: does NOT fire on blur when input is already empty", async () => {
    render(template<true>({ multiple: true, value: [], onInputChange }));

    // Focus and blur without typing
    await userEvent.click(harness.input);
    onInputChange.mockClear();
    await userEvent.tab();

    expect(onInputChange).not.toHaveBeenCalled();
  });
});

describe("onChange", () => {
  const onChange = jest.fn();

  afterEach(jest.clearAllMocks);

  it("calls on clear button click if value is selected and onBlur is not called", async () => {
    const onBlur = jest.fn();
    render(
      template({
        clearable: true,
        value: props.options[0],
        onChange,
        onBlur,
      })
    );

    await userEvent.click(harness.clearButton);

    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(onBlur).not.toHaveBeenCalled();
  });

  it("calls on clear button click if value(s) are selected, multiple", async () => {
    render(
      template<true>({
        clearable: true,
        multiple: true,
        value: [props.options[0]],
        onChange,
      })
    );

    await userEvent.click(harness.clearButton);

    expect(onChange).toHaveBeenLastCalledWith([]);
  });
  it("calls on clear button click with disabled values, multiple", async () => {
    render(
      template<true>({
        clearable: true,
        multiple: true,
        value: [props.options[0], props.options[3], props.options[7]],
        onChange,
      })
    );

    await userEvent.click(harness.clearButton);

    expect(onChange).toHaveBeenLastCalledWith([props.options[7]]);
  });

  it("calls on item click and onBlur is not called", async () => {
    const onBlur = jest.fn();
    render(
      template({
        onChange,
        onBlur,
      })
    );

    await userEvent.click(harness.input);
    await userEvent.keyboard("drake");
    await userEvent.click(harness.option);

    expect(onBlur).not.toHaveBeenCalled();
    expect(onChange).toHaveBeenLastCalledWith(props.options[2]);
  });
});

describe("adornment tests", () => {
  const GlobeIcon = jest.fn();
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it("startAdornment is present", () => {
    render(template({ startAdornment: <GlobeIcon /> }));

    expect(GlobeIcon).toHaveBeenCalled();
  });
  it("endAdornment is present", () => {
    render(template({ endAdornment: <GlobeIcon /> }));
    expect(GlobeIcon).toHaveBeenCalled();
  });
  it("endAdornment is not present when clearable and present value", () => {
    render(
      template({
        endAdornment: <GlobeIcon />,
        clearable: true,
        value: props.options[0],
      })
    );
    expect(GlobeIcon).not.toHaveBeenCalled();
  });
});

describe("optional label", () => {
  it("renders without a label when aria-label is provided via inputProps", () => {
    render(
      <ComboBox
        value={null}
        options={props.options}
        placeholder="Placeholder text"
        noOptionsLabel="No results"
        inputProps={{ "aria-label": "Search items" }}
      />
    );
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-label",
      "Search items"
    );
    expect(screen.queryByText("Label text")).not.toBeInTheDocument();
  });

  it("renders without a label when aria-labelledby is provided via inputProps", () => {
    render(
      <>
        <span id="external-label">External label</span>
        <ComboBox
          value={null}
          options={props.options}
          placeholder="Placeholder text"
          noOptionsLabel="No results"
          inputProps={{ "aria-labelledby": "external-label" }}
        />
      </>
    );
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-labelledby",
      "external-label"
    );
  });

  it("logs error when no label and no aria-label/aria-labelledby", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      <ComboBox
        value={null}
        options={props.options}
        placeholder="Placeholder text"
        noOptionsLabel="No results"
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "BaseComboBox:",
      expect.arrayContaining([expect.stringContaining("aria-labelledby")])
    );
    consoleSpy.mockRestore();
  });
});

describe("freeSolo", () => {
  const stringOptions = [
    { label: "Option 1", value: "option-1" },
    { label: "Option 2", value: "option-2" },
    { label: "Option 3", value: "option-3" },
  ];

  const freeSoloTemplate = (
    overrides: Partial<ComboBoxProps<string, boolean, true>> = {}
  ) => (
    <ComboBox<string, boolean, true>
      label="Label"
      placeholder="Placeholder"
      options={stringOptions}
      noOptionsLabel="No results"
      removeLabel="remove"
      clearLabel="clear"
      createOptionLabel="Add"
      freeSolo
      {...overrides}
    />
  );

  describe("single-select", () => {
    it("shows Add item when typing non-matching text", async () => {
      render(freeSoloTemplate());
      await userEvent.type(harness.input, "custom");
      expect(screen.getByText('Add "custom"')).toBeInTheDocument();
    });

    it("does not show Add item when input exactly matches an option", async () => {
      render(freeSoloTemplate());
      await userEvent.type(harness.input, "Option 1");
      expect(screen.queryByText(/^Add /)).not.toBeInTheDocument();
    });

    it("calls onChange with created option when clicking Add item", async () => {
      const onChange = jest.fn();
      render(freeSoloTemplate({ onChange }));
      await userEvent.type(harness.input, "custom");
      await userEvent.click(screen.getByText('Add "custom"'));
      expect(onChange).toHaveBeenCalledWith({
        value: "custom",
        label: "custom",
      });
    });

    it("closes menu after clicking Add item", async () => {
      render(freeSoloTemplate());
      await userEvent.type(harness.input, "custom");
      await userEvent.click(screen.getByText('Add "custom"'));
      expect(harness.list).not.toBeInTheDocument();
    });
  });

  describe("multi-select", () => {
    it("calls onChange with appended option when clicking Add item", async () => {
      const onChange = jest.fn();
      render(
        freeSoloTemplate({
          multiple: true,
          value: [stringOptions[0]],
          onChange,
        })
      );
      await userEvent.type(harness.input, "newTag");
      await userEvent.click(screen.getByText('Add "newTag"'));
      expect(onChange).toHaveBeenCalledWith([
        stringOptions[0],
        { value: "newTag", label: "newTag" },
      ]);
    });

    it("clears input after creating option", async () => {
      render(freeSoloTemplate({ multiple: true, value: [] }));
      await userEvent.type(harness.input, "newTag");
      await userEvent.click(screen.getByText('Add "newTag"'));
      expect(harness.input.value).toBe("");
    });

    it("does not show Add item for already-selected custom value", async () => {
      render(
        freeSoloTemplate({
          multiple: true,
          value: [{ value: "myTag", label: "myTag" }],
        })
      );
      await userEvent.type(harness.input, "myTag");
      expect(screen.queryByText(/^Add /)).not.toBeInTheDocument();
    });
  });

  describe("keyboard", () => {
    it("creates option on Enter when Add item is highlighted", async () => {
      const onChange = jest.fn();
      render(freeSoloTemplate({ onChange }));
      await userEvent.type(harness.input, "xyz");
      // "Add" item should be the only item, so activeIndex=0 after typing
      await userEvent.keyboard("[Enter]");
      expect(onChange).toHaveBeenCalledWith({
        value: "xyz",
        label: "xyz",
      });
    });

    it("prevents form submission when pressing Enter on Add item", async () => {
      const onSubmit = jest.fn();
      render(<form onSubmit={onSubmit}>{freeSoloTemplate()}</form>);
      await userEvent.type(harness.input, "xyz");
      await userEvent.keyboard("[Enter]");
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("blur behavior", () => {
    it("creates option on blur in single-select with unmatched text", async () => {
      const onChange = jest.fn();
      render(freeSoloTemplate({ onChange }));
      await userEvent.type(harness.input, "newValue");
      await userEvent.tab();
      expect(onChange).toHaveBeenCalledWith({
        value: "newValue",
        label: "newValue",
      });
    });

    it("does not create on blur when input matches current selection", async () => {
      const onChange = jest.fn();
      render(freeSoloTemplate({ value: stringOptions[0], onChange }));
      // Focus and blur without changing the input
      await userEvent.click(harness.input);
      await userEvent.tab();
      expect(onChange).not.toHaveBeenCalled();
    });

    it("does not create on blur with empty input", async () => {
      const onChange = jest.fn();
      render(freeSoloTemplate({ onChange }));
      await userEvent.click(harness.input);
      await userEvent.tab();
      expect(onChange).not.toHaveBeenCalled();
    });

    it("creates and appends on blur in multi-select with text", async () => {
      const onChange = jest.fn();
      render(
        freeSoloTemplate({
          multiple: true,
          value: [stringOptions[0]],
          onChange,
        })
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
      render(freeSoloTemplate({ onChange }));
      await userEvent.type(harness.input, "Option 1");
      await userEvent.tab();
      expect(onChange).not.toHaveBeenCalled();
    });

    it("does not create duplicate on blur when value already selected in multi-select", async () => {
      const onChange = jest.fn();
      render(
        freeSoloTemplate({
          multiple: true,
          value: [{ value: "myTag", label: "myTag" }],
          onChange,
        })
      );
      await userEvent.type(harness.input, "myTag");
      await userEvent.tab();
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("onCreateOption callback", () => {
    it("uses onCreateOption to create the option", async () => {
      const onCreateOption = jest.fn((input: string) => ({
        value: `custom-${input}`,
        label: `Custom: ${input}`,
      }));
      const onChange = jest.fn();
      render(freeSoloTemplate({ onCreateOption, onChange }));
      await userEvent.type(harness.input, "tag");
      await userEvent.click(screen.getByText('Add "tag"'));
      expect(onCreateOption).toHaveBeenCalledWith("tag");
      expect(onChange).toHaveBeenCalledWith({
        value: "custom-tag",
        label: "Custom: tag",
      });
    });
  });

  describe("prop combinations", () => {
    it("clearable: clears custom value", async () => {
      const onChange = jest.fn();
      render(
        freeSoloTemplate({
          clearable: true,
          value: { value: "custom", label: "custom" },
          onChange,
        })
      );
      await userEvent.click(harness.clearButton);
      expect(onChange).toHaveBeenCalledWith(null);
    });

    it("noOptionsLabel: shows Add item instead of noOptionsLabel", async () => {
      render(freeSoloTemplate({ noOptionsLabel: "No results" }));
      await userEvent.type(harness.input, "xyz");
      expect(screen.getByText('Add "xyz"')).toBeInTheDocument();
      expect(screen.queryByText("No results")).not.toBeInTheDocument();
    });

    it("name: custom values produce hidden form inputs", () => {
      render(
        <form data-testid="form">
          {freeSoloTemplate({
            name: "tags",
            value: { value: "myTag", label: "myTag" },
          })}
        </form>
      );
      const formData = new FormData(harness.form);
      expect(formData.get("tags[value]")).toEqual("myTag");
      expect(formData.get("tags[label]")).toEqual("myTag");
    });

    it("backspace removes custom value chip in multi-select", async () => {
      const onChange = jest.fn();
      render(
        freeSoloTemplate({
          multiple: true,
          value: [{ value: "myTag", label: "myTag" }],
          onChange,
        })
      );
      await userEvent.keyboard("[Tab]");
      await userEvent.keyboard("[Backspace]");
      expect(onChange).toHaveBeenCalledWith([]);
    });
  });

  describe("printErrors", () => {
    it("logs error when freeSolo with searchable=false", () => {
      const consoleSpy = jest.spyOn(console, "error").mockImplementation();
      render(
        <ComboBox
          label="Label"
          options={stringOptions}
          placeholder="Placeholder"
          noOptionsLabel="No results"
          createOptionLabel="Add"
          freeSolo
          // @ts-expect-error testing invalid prop combination
          searchable={false}
        />
      );
      expect(consoleSpy).toHaveBeenCalledWith(
        "BaseComboBox:",
        expect.arrayContaining([expect.stringContaining("freeSolo")])
      );
      consoleSpy.mockRestore();
    });

    it("logs error when freeSolo without createOptionLabel", () => {
      const consoleSpy = jest.spyOn(console, "error").mockImplementation();
      render(
        <ComboBox
          label="Label"
          options={stringOptions}
          placeholder="Placeholder"
          noOptionsLabel="No results"
          freeSolo
        />
      );
      expect(consoleSpy).toHaveBeenCalledWith(
        "BaseComboBox:",
        expect.arrayContaining([expect.stringContaining("createOptionLabel")])
      );
      consoleSpy.mockRestore();
    });

    it("logs error when freeSolo with singleLine", () => {
      const consoleSpy = jest.spyOn(console, "error").mockImplementation();
      render(
        <ComboBox
          label="Label"
          options={stringOptions}
          placeholder="Placeholder"
          noOptionsLabel="No results"
          createOptionLabel="Add"
          freeSolo
          multiple
          singleLine
          value={[]}
        />
      );
      expect(consoleSpy).toHaveBeenCalledWith(
        "BaseComboBox:",
        expect.arrayContaining([expect.stringContaining("singleLine")])
      );
      consoleSpy.mockRestore();
    });
  });

  describe("createOptionLabel localization", () => {
    it("uses custom createOptionLabel", async () => {
      render(freeSoloTemplate({ createOptionLabel: "Create" }));
      await userEvent.type(harness.input, "tag");
      expect(screen.getByText('Create "tag"')).toBeInTheDocument();
    });
  });
});

describe("multi-select singleLine (searchable)", () => {
  const selectedValues = [
    { value: 0, label: "The cosmos awaits" },
    { value: 2, label: "Drake Equation bits of moving fluff" },
  ];

  it("shows comma-separated display text when values are selected", () => {
    render(
      <ComboBox
        value={selectedValues}
        multiple
        singleLine
        options={props.options}
        label="Label"
        noOptionsLabel="No results"
      />
    );
    expect(harness.input.value).toBe(
      "The cosmos awaits, Drake Equation bits of moving fluff"
    );
  });

  it("does not render Chips in singleLine mode", () => {
    render(
      <ComboBox
        value={selectedValues}
        multiple
        singleLine
        options={props.options}
        label="Label"
        removeLabel="remove"
        noOptionsLabel="No results"
      />
    );
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("restores comma-separated text on blur after search", async () => {
    const user = userEvent.setup();
    render(
      <ComboBox
        value={selectedValues}
        multiple
        singleLine
        options={props.options}
        label="Label"
        noOptionsLabel="No results"
      />
    );
    // Focus and type a search term
    await user.click(harness.input);
    await user.clear(harness.input);
    await user.type(harness.input, "Drake");
    expect(harness.input.value).toBe("Drake");

    // Blur by tabbing
    await user.tab();
    expect(harness.input.value).toBe(
      "The cosmos awaits, Drake Equation bits of moving fluff"
    );
  });

  it("updates display text when value prop changes", () => {
    const { rerender } = render(
      <ComboBox
        value={selectedValues}
        multiple
        singleLine
        options={props.options}
        label="Label"
        noOptionsLabel="No results"
      />
    );
    expect(harness.input.value).toBe(
      "The cosmos awaits, Drake Equation bits of moving fluff"
    );

    rerender(
      <ComboBox
        value={[selectedValues[0]]}
        multiple
        singleLine
        options={props.options}
        label="Label"
        noOptionsLabel="No results"
      />
    );
    expect(harness.input.value).toBe("The cosmos awaits");
  });

  it("does not select disabled options by typing their label", async () => {
    const onChange = jest.fn();
    const user = userEvent.setup();
    render(
      <ComboBox
        value={[{ value: 0, label: "The cosmos awaits" }]}
        multiple
        singleLine
        options={props.options}
        label="Label"
        noOptionsLabel="No results"
        onChange={onChange}
      />
    );
    // Type a disabled option's label as a comma-separated entry
    await user.click(harness.input);
    await user.clear(harness.input);
    await user.type(
      harness.input,
      "The cosmos awaits, The universe vastness is bearable only through love"
    );
    await user.tab();
    // The disabled option should NOT have been added
    expect(onChange).not.toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ value: 7 })])
    );
  });

  it("preserves disabled selections when clearing input", async () => {
    const onChange = jest.fn();
    const user = userEvent.setup();
    const disabledOption = {
      value: 7,
      label: "The universe vastness is bearable only through love",
      disabled: true,
    };
    render(
      <ComboBox
        value={[{ value: 0, label: "The cosmos awaits" }, disabledOption]}
        multiple
        singleLine
        options={props.options}
        label="Label"
        noOptionsLabel="No results"
        onChange={onChange}
      />
    );
    await user.click(harness.input);
    await user.clear(harness.input);
    // Clearing should preserve disabled selection
    expect(onChange).toHaveBeenCalledWith([disabledOption]);
  });

  // Spec: combobox-single-line-selection-sync. Re-parsing the display text is
  // lossy for these labels, so leaving the field must not re-derive the
  // selection from it.
  describe("unedited selection survives blur", () => {
    const Controlled = ({
      options,
      initialValue = [],
      onChange,
      onInputChange,
    }: {
      options: Option<number>[];
      initialValue?: Option<number>[];
      onChange?: (value: Option<number>[]) => void;
      onInputChange?: ComboBoxProps<number, true>["onInputChange"];
    }) => {
      const [value, setValue] = React.useState(initialValue);
      return (
        <>
          <ComboBox<number, true>
            value={value}
            multiple
            singleLine
            options={options}
            label="Label"
            placeholder="Pick many"
            noOptionsLabel="No results"
            onChange={next => {
              onChange?.(next);
              setValue(next);
            }}
            onInputChange={onInputChange}
          />
          <button type="button">Next field</button>
        </>
      );
    };

    let warnSpy: jest.SpyInstance;
    beforeEach(() => {
      // Comma-containing labels trigger the singleLine dev warning.
      warnSpy = jest.spyOn(console, "warn").mockImplementation();
    });
    afterEach(() => {
      warnSpy.mockRestore();
    });

    const padded = { value: 0, label: " Some Product" };
    const b = { value: 1, label: "B" };
    const c = { value: 2, label: "C" };
    const comma = { value: 3, label: "Warhammer 40,000" };
    const banana = { value: 4, label: "Banana" };
    const firstSame = { value: 5, label: "Same" };
    const secondSame = { value: 6, label: "Same" };
    const locked = { value: 7, label: "Locked", disabled: true };

    it("keeps a whitespace-padded label picked from the list when focus leaves", async () => {
      const onChange = jest.fn();
      const user = userEvent.setup();
      render(<Controlled options={[padded, b, c]} onChange={onChange} />);

      await user.click(harness.input);
      await user.click(screen.getByRole("option", { name: "Some Product" }));
      await user.click(screen.getByRole("option", { name: "B" }));
      await user.click(screen.getByRole("option", { name: "C" }));
      expect(onChange).toHaveBeenCalledTimes(3);
      expect(onChange).toHaveBeenLastCalledWith([padded, b, c]);

      await user.keyboard("[Escape]");
      expect(harness.list).toBeNull();
      await user.click(document.body);

      expect(harness.input).not.toHaveFocus();
      expect(onChange).toHaveBeenCalledTimes(3);
      expect(harness.input.value).toBe(" Some Product, B, C");
    });

    const selections: { name: string; selection: Option<number>[] }[] = [
      { name: "a comma-containing label", selection: [comma, b] },
      {
        name: "the second of two options sharing a label",
        selection: [secondSame],
      },
      { name: "a whitespace-padded label", selection: [padded, c] },
      { name: "a disabled selection", selection: [locked, b] },
    ];

    // Each blur path is its own test so one failing path cannot mask another.
    const blurPaths: {
      path: string;
      leave: (user: ReturnType<typeof userEvent.setup>) => Promise<void>;
    }[] = [
      {
        path: "Tab with the list open",
        leave: async user => {
          await user.click(harness.input);
          expect(harness.list).not.toBeNull();
          await user.tab();
        },
      },
      {
        path: "Tab with the list closed",
        leave: async user => {
          await user.click(harness.input);
          await user.keyboard("[Escape]");
          expect(harness.list).toBeNull();
          await user.tab();
          expect(
            screen.getByRole("button", { name: "Next field" })
          ).toHaveFocus();
        },
      },
      {
        path: "a press elsewhere with the list closed",
        leave: async user => {
          await user.click(harness.input);
          await user.keyboard("[Escape]");
          expect(harness.list).toBeNull();
          await user.click(document.body);
          expect(harness.input).not.toHaveFocus();
        },
      },
    ];

    describe.each(selections)("keeps $name", ({ selection }) => {
      it.each(blurPaths)(
        "when focus leaves via $path without an edit",
        async ({ leave }) => {
          const onChange = jest.fn();
          const user = userEvent.setup();
          render(
            <Controlled
              options={[padded, b, c, comma, firstSame, secondSame, locked]}
              initialValue={selection}
              onChange={onChange}
            />
          );
          const displayText = selection.map(o => o.label).join(", ");
          expect(harness.input.value).toBe(displayText);

          await leave(user);

          expect(onChange).not.toHaveBeenCalled();
          expect(harness.input.value).toBe(displayText);
        }
      );
    });

    it("restores the display text without the trailing separator when tabbing out after a pick", async () => {
      const onChange = jest.fn();
      const onInputChange = jest.fn();
      const user = userEvent.setup();
      render(
        <Controlled
          options={[padded, b, c]}
          initialValue={[padded]}
          onChange={onChange}
          onInputChange={onInputChange}
        />
      );

      await user.click(harness.input);
      await user.click(screen.getByRole("option", { name: "B" }));
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenLastCalledWith([padded, b]);
      expect(harness.input.value).toBe(" Some Product, B, ");
      expect(harness.list).not.toBeNull();

      await user.tab();

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(harness.input.value).toBe(" Some Product, B");
      // The stable field keeps its released Tab-out reason.
      expect(onInputChange).toHaveBeenLastCalledWith(
        " Some Product, B",
        "valueChange"
      );
      expect(onInputChange).not.toHaveBeenCalledWith(
        " Some Product, B",
        "inputRestore"
      );
    });

    it("keeps a comma-containing selection while a search term is typed after it", async () => {
      const onChange = jest.fn();
      const user = userEvent.setup();
      render(
        <Controlled
          options={[comma, banana]}
          initialValue={[comma]}
          onChange={onChange}
        />
      );

      await user.click(harness.input);
      await user.type(harness.input, ", Ban");
      expect(harness.input.value).toBe("Warhammer 40,000, Ban");
      expect(onChange).not.toHaveBeenCalled();

      await user.type(harness.input, "ana");
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenLastCalledWith([comma, banana]);
    });
  });
});

// ---------------------------------------------------------------------------
// Non-searchable (Select) mode branches
// ---------------------------------------------------------------------------

describe("non-searchable (Select) mode", () => {
  const selectTemplate = (
    overrides: Partial<ComboBoxProps<number, boolean, false>> = {}
  ) => (
    <ComboBox<number, boolean, false>
      searchable={false}
      label="Label"
      options={props.options}
      placeholder="Pick one"
      noOptionsLabel="No results"
      removeLabel="remove"
      {...overrides}
    />
  );

  it("Escape closes the menu in non-searchable mode", async () => {
    render(selectTemplate({ value: null }));
    const container = screen.getByRole("combobox");
    await userEvent.click(container);
    expect(harness.list).toBeInTheDocument();
    await userEvent.keyboard("[Escape]");
    expect(harness.list).not.toBeInTheDocument();
  });

  it("ArrowDown opens the menu in non-searchable mode", async () => {
    render(selectTemplate({ value: null }));
    const container = screen.getByRole("combobox");
    container.focus();
    await userEvent.keyboard("[ArrowDown]");
    expect(harness.list).toBeInTheDocument();
  });

  it("Enter opens the menu in non-searchable mode", async () => {
    render(selectTemplate({ value: null }));
    const container = screen.getByRole("combobox");
    container.focus();
    await userEvent.keyboard("[Enter]");
    expect(harness.list).toBeInTheDocument();
  });

  it("Space opens the menu in non-searchable mode", async () => {
    render(selectTemplate({ value: null }));
    const container = screen.getByRole("combobox");
    container.focus();
    await userEvent.keyboard(" ");
    expect(harness.list).toBeInTheDocument();
  });

  it("renders display text for single-select non-searchable", () => {
    render(selectTemplate({ value: props.options[0] }));
    expect(screen.getByText("The cosmos awaits")).toBeInTheDocument();
  });

  it("renders display text for multi-select singleLine non-searchable", () => {
    render(
      selectTemplate({
        value: [props.options[0], props.options[3]],
        multiple: true,
        singleLine: true,
      })
    );
    expect(
      screen.getByText(
        "The cosmos awaits, Number one the ash of stellar alchemy"
      )
    ).toBeInTheDocument();
  });

  it("does not render text when multi-select has selections (chips shown)", () => {
    render(
      selectTemplate({
        value: [props.options[0]],
        multiple: true,
      })
    );
    // In multi-select non-singleLine, display text is not shown (chips are shown instead)
    // The ComboBoxText placeholder should not render when hasSelection is true
    expect(screen.queryByText("Pick one")).not.toBeInTheDocument();
  });

  it("does not open menu in readOnly non-searchable mode", async () => {
    render(selectTemplate({ value: props.options[0], readOnly: true }));
    const container = screen.getByRole("combobox");
    container.focus();
    await userEvent.keyboard("[ArrowDown]");
    expect(harness.list).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// printErrors: additional branch coverage
// ---------------------------------------------------------------------------

describe("printErrors additional branches", () => {
  let consoleSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, "error").mockImplementation();
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  it("warns for inAsyncWrapper without required props", () => {
    render(
      <ComboBox
        label="Label"
        options={props.options}
        value={null}
        placeholder="Pick one"
        inAsyncWrapper
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "BaseComboBox:",
      expect.arrayContaining([expect.stringContaining("loadingLabel")])
    );
  });

  it("warns for loading/loadingLabel without inAsyncWrapper", () => {
    render(
      <ComboBox
        label="Label"
        options={props.options}
        value={null}
        placeholder="Pick one"
        loading
        loadingLabel="Loading..."
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "BaseComboBox:",
      expect.arrayContaining([expect.stringContaining("inAsyncWrapper")])
    );
  });

  it("warns for selectAllOption without selectAllLabel", () => {
    render(
      <ComboBox<number, true>
        label="Label"
        options={props.options}
        value={[]}
        placeholder="Pick many"
        multiple
        selectAllOption
        removeLabel="remove"
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "BaseComboBox:",
      expect.arrayContaining([expect.stringContaining("selectAllLabel")])
    );
  });

  it("warns for selectAllOption without multiple", () => {
    render(
      <ComboBox
        label="Label"
        options={props.options}
        value={null}
        placeholder="Pick one"
        selectAllOption
        selectAllLabel="Select All"
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "BaseComboBox:",
      expect.arrayContaining([expect.stringContaining("multi-select")])
    );
  });

  it("warns for singleLine multi-select with comma-containing labels", () => {
    const warnSpy = jest.spyOn(console, "warn").mockImplementation();
    const commaOptions = [
      { value: 0, label: "Alpha, Omega" },
      { value: 1, label: "Beta" },
    ];
    render(
      <ComboBox
        label="Label"
        options={commaOptions}
        value={[]}
        placeholder="Pick many"
        multiple
        singleLine
        removeLabel="remove"
      />
    );
    expect(warnSpy).toHaveBeenCalledWith(
      "BaseComboBox:",
      expect.arrayContaining([
        expect.stringContaining(
          "typed or pasted text is split on every comma, so typing or pasting such a label cannot select it"
        ),
      ])
    );
    warnSpy.mockRestore();
  });
});

// ---------------------------------------------------------------------------
// disabled + clearable clears value
// ---------------------------------------------------------------------------

describe("disabled + clearable auto-clear", () => {
  it("clears multi-select value when disabled and clearable", () => {
    const onChange = jest.fn();
    render(
      <ComboBox<number, true>
        label="Label"
        options={props.options}
        value={[props.options[0]]}
        onChange={onChange}
        disabled
        clearable
        clearLabel="clear"
        placeholder="Pick many"
        multiple
        removeLabel="remove"
      />
    );
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it("clears single-select value when disabled and clearable", () => {
    const onChange = jest.fn();
    render(
      <ComboBox
        label="Label"
        options={props.options}
        value={props.options[0]}
        onChange={onChange}
        disabled
        clearable
        clearLabel="clear"
        placeholder="Pick one"
      />
    );
    expect(onChange).toHaveBeenCalledWith(null);
  });
});

// ---------------------------------------------------------------------------
// selectAll option
// ---------------------------------------------------------------------------

describe("selectAll option", () => {
  const selectAllOptions = [
    { value: 0, label: "Alpha" },
    { value: 1, label: "Beta" },
    { value: 2, label: "Gamma" },
  ];

  it("renders Select All option in multi-select", async () => {
    render(
      <ComboBox<number, true>
        label="Label"
        options={selectAllOptions}
        value={[]}
        multiple
        selectAllOption
        selectAllLabel="Select All"
        placeholder="Pick many"
        removeLabel="remove"
        noOptionsLabel="No results"
      />
    );
    await userEvent.click(harness.input);
    expect(screen.getByText("Select All")).toBeInTheDocument();
  });

  it("selects all options when Select All is clicked", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox<number, true>
        label="Label"
        options={selectAllOptions}
        value={[]}
        onChange={onChange}
        multiple
        selectAllOption
        selectAllLabel="Select All"
        placeholder="Pick many"
        removeLabel="remove"
        noOptionsLabel="No results"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.click(screen.getByText("Select All"));
    expect(onChange).toHaveBeenCalledWith(selectAllOptions);
  });

  it("clears all options when Select All is clicked and all are selected", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox<number, true>
        label="Label"
        options={selectAllOptions}
        value={selectAllOptions}
        onChange={onChange}
        multiple
        selectAllOption
        selectAllLabel="Select All"
        placeholder="Pick many"
        removeLabel="remove"
        noOptionsLabel="No results"
      />
    );
    await userEvent.click(harness.input);
    await userEvent.click(screen.getByText("Select All"));
    // When all selected, clicking Select All should clear (call clear())
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it("shows selectAll with partial selection status as indeterminate", async () => {
    render(
      <ComboBox<number, true>
        label="Label"
        options={selectAllOptions}
        value={[selectAllOptions[0]]}
        multiple
        selectAllOption
        selectAllLabel="Select All"
        placeholder="Pick many"
        removeLabel="remove"
        noOptionsLabel="No results"
      />
    );
    await userEvent.click(harness.input);
    // The checkbox inside the Select All option reflects indeterminate
    // state via data-state="indeterminate". Asserting on it catches
    // regressions that the "Select All" label alone cannot.
    /* eslint-disable testing-library/no-node-access */
    const selectAllOption = screen.getByText("Select All").closest("[role]");
    const indeterminateMark = selectAllOption?.querySelector(
      '[data-state="indeterminate"]'
    );
    /* eslint-enable testing-library/no-node-access */
    expect(indeterminateMark).toBeInTheDocument();
  });

  it("selects all via Enter key on Select All item", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox<number, true>
        label="Label"
        options={selectAllOptions}
        value={[]}
        onChange={onChange}
        multiple
        selectAllOption
        selectAllLabel="Select All"
        placeholder="Pick many"
        removeLabel="remove"
        noOptionsLabel="No results"
      />
    );
    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[ArrowDown]");
    // First navigable item should be Select All
    await userEvent.keyboard("[Enter]");
    expect(onChange).toHaveBeenCalledWith(selectAllOptions);
  });
});

// ---------------------------------------------------------------------------
// singleLine multi-select: Backspace does nothing (covered by Backspace guard)
// ---------------------------------------------------------------------------

describe("singleLine multi-select Backspace", () => {
  it("backspace in singleLine edits text instead of removing chips", async () => {
    const onChange = jest.fn();
    render(
      <ComboBox<number, true>
        label="Label"
        options={[
          { value: 0, label: "Alpha" },
          { value: 1, label: "Beta" },
        ]}
        value={[
          { value: 0, label: "Alpha" },
          { value: 1, label: "Beta" },
        ]}
        onChange={onChange}
        multiple
        singleLine
        placeholder="Pick many"
      />
    );
    // In singleLine mode, the input shows comma-separated text "Alpha, Beta"
    expect(harness.input.value).toBe("Alpha, Beta");

    // Focus the input and press Backspace, edits text, not chip removal
    harness.input.focus();
    await userEvent.keyboard("[Backspace]");

    // Backspace edits the comma-separated text (deletes trailing char -> "Alpha, Bet"),
    // which triggers comma-based sync removing "Beta" since "Bet" doesn't match.
    // This is distinct from the chip-removal Backspace path (guarded by !singleLine).
    expect(onChange).toHaveBeenCalledWith([{ label: "Alpha", value: 0 }]);
  });
});

// ---------------------------------------------------------------------------
// Which pointer targets open the menu (spec: combobox-pointer-open-target)
// ---------------------------------------------------------------------------

describe("pointer open target", () => {
  // These tests are about which DOM node receives the press, so they have to
  // walk to specific nodes rather than query by role, hence the targeted
  // `no-node-access` exemptions on the helpers below.
  const pointerOptions = [
    { value: 0, label: "Cosmos" },
    { value: 1, label: "Drake" },
    { value: 2, label: "Kindling" },
    { value: 3, label: "Alchemy" },
    { value: 4, label: "Creatures" },
    { value: 5, label: "Stardust" },
    { value: 6, label: "Vastness", disabled: true },
  ];
  const first = pointerOptions[0];
  const second = pointerOptions[1];
  const disabledOption = pointerOptions[6];

  const selectTemplate = (
    overrides: Partial<ComboBoxProps<number, boolean, false>> = {}
  ) => (
    <ComboBox<number, boolean, false>
      searchable={false}
      label="Label"
      options={pointerOptions}
      placeholder="Pick one"
      noOptionsLabel="No results"
      removeLabel="remove"
      clearLabel="clear"
      {...overrides}
    />
  );

  /** The `Text` node inside the chip that renders its label. */
  const chipLabel = (label: string) => within(chipBody(label)).getByText(label);
  /** The `ChipGroup`, i.e. the gap between and around the chips. */
  const chipGroup = (label: string) =>
    // eslint-disable-next-line testing-library/no-node-access
    chipBody(label).parentElement!;
  /** The field wrapper around the selection region, the field's own padding. */
  const fieldPadding = () =>
    // eslint-disable-next-line testing-library/no-node-access
    screen.getByRole("combobox").parentElement!;

  const searchableTemplate = (
    overrides: Partial<ComboBoxProps<number, boolean, true>> = {}
  ) => (
    <ComboBox<number, boolean, true>
      searchable
      label="Label"
      options={pointerOptions}
      placeholder="Pick one"
      noOptionsLabel="No results"
      removeLabel="remove"
      clearLabel="clear"
      {...overrides}
    />
  );

  /**
   * A `renderLabel` selection that nests an interactive control: the label
   * itself is inert, the `<button>` inside it owns its own press.
   */
  const customLabelTemplate = (onCustomClick: () => void) =>
    selectTemplate({
      value: [first],
      multiple: true,
      renderLabel: option => (
        <span key={option.value} data-testid="custom-label">
          {option.label}
          <button type="button" onClick={onCustomClick}>
            custom action
          </button>
        </span>
      ),
    });

  it("opens the menu when a selection chip's body is pressed", async () => {
    const onChange = jest.fn();
    render(
      selectTemplate({ value: [first, second], multiple: true, onChange })
    );
    expect(harness.list).not.toBeInTheDocument();

    await userEvent.click(chipBody(first.label));

    expect(harness.list).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("opens the menu when a selection chip's label text is pressed", async () => {
    const onChange = jest.fn();
    render(
      selectTemplate({ value: [first, second], multiple: true, onChange })
    );

    await userEvent.click(chipLabel(second.label));

    expect(harness.list).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("opens the menu when the gap between the chips is pressed", async () => {
    render(selectTemplate({ value: [first, second], multiple: true }));

    await userEvent.click(chipGroup(first.label));

    expect(harness.list).toBeInTheDocument();
  });

  it("opens the menu from a chip on any row once the chips wrap", async () => {
    const wrapped = pointerOptions.slice(0, 6);
    render(selectTemplate({ value: wrapped, multiple: true }));

    await userEvent.click(chipBody(wrapped[wrapped.length - 1].label));

    expect(harness.list).toBeInTheDocument();
  });

  it("toggles the menu closed when a chip is pressed again", async () => {
    render(selectTemplate({ value: [first, second], multiple: true }));

    // Held across the loop: once the menu is open `FloatingFocusManager` marks
    // the field `aria-hidden`, so a role query no longer reaches the chip.
    const chip = chipBody(first.label);

    await userEvent.click(chip);
    expect(harness.list).toBeInTheDocument();

    await userEvent.click(chip);
    expect(harness.list).not.toBeInTheDocument();

    await userEvent.click(chip);
    expect(harness.list).toBeInTheDocument();
  });

  it("removes the item without opening the menu when a chip's remove control is pressed", async () => {
    const onChange = jest.fn();
    const { rerender } = render(
      selectTemplate({ value: [first, second], multiple: true, onChange })
    );

    await userEvent.click(chipRemoveControl(first.label));

    expect(onChange).toHaveBeenCalledWith([second]);
    expect(harness.list).not.toBeInTheDocument();

    rerender(selectTemplate({ value: [second], multiple: true, onChange }));
    expect(
      screen.queryByRole("button", { name: `${first.label}, remove` })
    ).not.toBeInTheDocument();
  });

  it("leaves the menu's open state alone when a chip is removed while it is open", async () => {
    const onChange = jest.fn();
    render(
      selectTemplate({ value: [first, second], multiple: true, onChange })
    );

    const chip = chipBody(first.label);
    const remove = chipRemoveControl(first.label);

    await userEvent.click(chip);
    expect(harness.list).toBeInTheDocument();

    await userEvent.click(remove);

    expect(onChange).toHaveBeenCalledWith([second]);
    expect(harness.list).toBeInTheDocument();
  });

  it("opens and closes the menu exactly once per press of the expand toggle", async () => {
    render(selectTemplate({ value: [first, second], multiple: true }));

    await userEvent.click(harness.dropdownButton);
    expect(harness.list).toBeInTheDocument();

    await userEvent.click(harness.dropdownButton);
    expect(harness.list).not.toBeInTheDocument();
  });

  it("clears the selection without opening the menu when the clear control is pressed", async () => {
    const onChange = jest.fn();
    render(
      selectTemplate({
        value: [first, second],
        multiple: true,
        clearable: true,
        onChange,
      })
    );

    await userEvent.click(harness.clearButton);

    expect(onChange).toHaveBeenCalledWith([]);
    expect(harness.list).not.toBeInTheDocument();
  });

  it("opens the menu when a single-select field's displayed value is pressed", async () => {
    render(selectTemplate({ value: first }));

    // The value text is a `pointer-events: none` span, so a press on it is
    // routed by the browser to the selection region that contains it.
    const valueText = screen.getByText(first.label);
    expect(getComputedStyle(valueText).pointerEvents).toBe("none");
    expect(screen.getByRole("combobox")).toContainElement(valueText);

    await userEvent.click(screen.getByRole("combobox"));

    expect(harness.list).toBeInTheDocument();
  });

  it("opens the menu when a singleLine multi-select's comma-joined text is pressed", async () => {
    render(
      selectTemplate({
        value: [first, second],
        multiple: true,
        singleLine: true,
      })
    );

    const joinedText = screen.getByText(`${first.label}, ${second.label}`);
    expect(getComputedStyle(joinedText).pointerEvents).toBe("none");
    expect(screen.getByRole("combobox")).toContainElement(joinedText);

    await userEvent.click(screen.getByRole("combobox"));

    expect(harness.list).toBeInTheDocument();
  });

  it("opens the menu when the field's own padding is pressed", async () => {
    render(selectTemplate({ value: [first, second], multiple: true }));

    await userEvent.click(fieldPadding());

    expect(harness.list).toBeInTheDocument();
  });

  it("opens the menu when a consumer-rendered selection is pressed", async () => {
    render(customLabelTemplate(jest.fn()));

    await userEvent.click(screen.getByTestId("custom-label"));

    expect(harness.list).toBeInTheDocument();
  });

  it("does not open the menu when a control inside a consumer-rendered selection is pressed", async () => {
    const onCustomClick = jest.fn();
    render(customLabelTemplate(onCustomClick));

    await userEvent.click(
      screen.getByRole("button", { name: "custom action" })
    );

    expect(onCustomClick).toHaveBeenCalledTimes(1);
    expect(harness.list).not.toBeInTheDocument();
  });

  it("does not open the menu when a chip in a disabled field is pressed", async () => {
    const onChange = jest.fn();
    render(
      selectTemplate({
        value: [first, second],
        multiple: true,
        disabled: true,
        onChange,
      })
    );

    await userEvent.click(chipBody(first.label));

    expect(harness.list).not.toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("does not open the menu or change the selection when a chip in a readOnly field is pressed", async () => {
    const onChange = jest.fn();
    render(
      selectTemplate({
        value: [first, second],
        multiple: true,
        readOnly: true,
        onChange,
      })
    );

    await userEvent.click(chipBody(first.label));

    expect(harness.list).not.toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("does not remove a chip by pointer in a readOnly field", async () => {
    const onChange = jest.fn();
    render(
      selectTemplate({
        value: [first, second],
        multiple: true,
        readOnly: true,
        onChange,
      })
    );

    await userEvent.click(chipRemoveControl(first.label));

    expect(onChange).not.toHaveBeenCalled();
    expect(harness.list).not.toBeInTheDocument();
  });

  it("does not open the menu when a disabled option's chip in an enabled field is pressed", async () => {
    const onChange = jest.fn();
    render(
      selectTemplate({
        value: [first, disabledOption],
        multiple: true,
        onChange,
      })
    );

    await userEvent.click(chipBody(disabledOption.label));

    expect(harness.list).not.toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("opens the menu when an enabled chip is pressed in a field that also has a disabled option's chip", async () => {
    render(selectTemplate({ value: [first, disabledOption], multiple: true }));

    await userEvent.click(chipBody(first.label));

    expect(harness.list).toBeInTheDocument();
  });

  it("searchable multi-select: pressing the input opens the menu and typing still filters", async () => {
    render(searchableTemplate({ value: [first, second], multiple: true }));

    await userEvent.click(harness.input);
    expect(harness.list).toBeInTheDocument();

    await userEvent.type(harness.input, "Drake");
    expect(screen.getAllByRole("option")).toHaveLength(1);
  });

  it("searchable multi-select: pressing a chip opens the menu and focuses the combo-box element", async () => {
    render(searchableTemplate({ value: [first, second], multiple: true }));

    await userEvent.click(chipBody(first.label));

    expect(harness.list).toBeInTheDocument();
    expect(harness.input).toHaveFocus();

    await userEvent.keyboard("[ArrowDown]");
    expect(harness.input).toHaveAttribute("aria-activedescendant");
  });

  it("removes a chip with Enter or Space on its remove control without opening the menu", async () => {
    const onChange = jest.fn();
    render(
      selectTemplate({ value: [first, second], multiple: true, onChange })
    );

    chipRemoveControl(first.label).focus();
    await userEvent.keyboard("[Enter]");
    expect(onChange).toHaveBeenCalledWith([second]);
    expect(harness.list).not.toBeInTheDocument();

    onChange.mockClear();
    chipRemoveControl(second.label).focus();
    await userEvent.keyboard(" ");
    expect(onChange).toHaveBeenCalledWith([first]);
    expect(harness.list).not.toBeInTheDocument();
  });

  it("still removes the last chip with Backspace in an empty search input", async () => {
    const onChange = jest.fn();
    render(
      searchableTemplate({ value: [first, second], multiple: true, onChange })
    );

    harness.input.focus();
    await userEvent.keyboard("[Backspace]");

    expect(onChange).toHaveBeenCalledWith([first]);
  });
});

// ---------------------------------------------------------------------------
// Where focus goes when a removal empties the selection
// (spec: combobox-selection-removal-focus)
// ---------------------------------------------------------------------------

describe("focus after a removal empties the selection", () => {
  const removalOptions = [
    { value: 0, label: "Cosmos" },
    { value: 1, label: "Drake" },
    { value: 2, label: "Vastness", disabled: true },
  ];
  const [cosmos, drake, vastness] = removalOptions;

  /**
   * Uncontrolled on purpose: the removal has to actually empty the field for the
   * `ChipGroup` to unmount, which is the case under test.
   */
  const selectTemplate = (
    overrides: Partial<ComboBoxProps<number, true, false>> = {}
  ) => (
    <ComboBox<number, true, false>
      searchable={false}
      multiple
      label="Label"
      options={removalOptions}
      placeholder="Pick some"
      noOptionsLabel="No results"
      removeLabel="remove"
      defaultValue={[cosmos]}
      {...overrides}
    />
  );

  const searchableTemplate = (
    overrides: Partial<ComboBoxProps<number, true, true>> = {}
  ) => (
    <ComboBox<number, true, true>
      searchable
      multiple
      label="Label"
      options={removalOptions}
      placeholder="Pick some"
      noOptionsLabel="No results"
      removeLabel="remove"
      defaultValue={[cosmos]}
      {...overrides}
    />
  );

  /** The field's own focus target. */
  const field = () => screen.getByRole("combobox", { hidden: true });

  it("moves focus to the field when the last chip is removed by pointer", async () => {
    render(selectTemplate());

    await userEvent.click(chipRemoveControl(cosmos.label));

    expect(field()).toHaveFocus();
    expect(document.body).not.toHaveFocus();
  });

  it("moves focus to the field when the last chip is removed with Enter", async () => {
    render(selectTemplate());

    chipRemoveControl(cosmos.label).focus();
    await userEvent.keyboard("[Enter]");

    expect(field()).toHaveFocus();
    expect(document.body).not.toHaveFocus();
  });

  it("moves focus to the field when the last chip is removed with Space", async () => {
    render(selectTemplate());

    chipRemoveControl(cosmos.label).focus();
    await userEvent.keyboard(" ");

    expect(field()).toHaveFocus();
    expect(document.body).not.toHaveFocus();
  });

  it("returns focus to the search input of a searchable field", async () => {
    render(searchableTemplate());

    await userEvent.click(chipRemoveControl(cosmos.label));

    // The caret has to land in the input itself, not on a wrapper, so the next
    // keystroke filters instead of being dropped.
    expect(harness.input).toHaveFocus();
    expect(field()).toBe(harness.input);

    await userEvent.keyboard("Drake");
    expect(harness.input).toHaveValue("Drake");
  });

  it("leaves the chip group's focus target alone when chips remain", async () => {
    render(selectTemplate({ defaultValue: [cosmos, drake] }));

    await userEvent.click(chipRemoveControl(cosmos.label));

    // `ChipGroup`'s own fallback owns this case, and the field must not move
    // focus a second time.
    expect(chipRemoveControl(drake.label)).toHaveFocus();
    expect(field()).not.toHaveFocus();
  });

  it("treats a remaining disabled chip as a selection", async () => {
    render(selectTemplate({ defaultValue: [cosmos, vastness] }));

    await userEvent.click(chipRemoveControl(cosmos.label));

    // The group is still mounted around the disabled chip, so its container
    // fallback keeps focus and the field stays out of it.
    expect(screen.getByText(vastness.label)).toBeInTheDocument();
    expect(field()).not.toHaveFocus();
    expect(document.body).not.toHaveFocus();
  });

  it("ends on the field after clearing several chips one after another", async () => {
    render(selectTemplate({ defaultValue: [cosmos, drake] }));

    await userEvent.click(chipRemoveControl(cosmos.label));
    expect(chipRemoveControl(drake.label)).toHaveFocus();

    await userEvent.click(chipRemoveControl(drake.label));

    expect(field()).toHaveFocus();
    expect(document.body).not.toHaveFocus();
  });

  it("keeps focus in place when the last chip is removed with Backspace", async () => {
    render(searchableTemplate());

    harness.input.focus();
    await userEvent.keyboard("[Backspace]");

    // Backspace never goes through a chip's remove control, so the field has no
    // focus to restore and must not move it a second time.
    expect(harness.input).toHaveFocus();
    expect(screen.queryByText(cosmos.label)).not.toBeInTheDocument();
  });

  it("does not open the menu or alter the selection when it returns focus", async () => {
    const onChange = jest.fn();
    render(selectTemplate({ onChange }));

    await userEvent.click(chipRemoveControl(cosmos.label));

    expect(field()).toHaveFocus();
    expect(harness.list).not.toBeInTheDocument();
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it("leaves the field operable on the next interaction", async () => {
    render(selectTemplate());

    await userEvent.click(chipRemoveControl(cosmos.label));
    expect(harness.list).not.toBeInTheDocument();

    await userEvent.keyboard("[ArrowDown]");

    expect(harness.list).toBeInTheDocument();
  });

  it("adds no tab stop to receive the returned focus", async () => {
    render(selectTemplate());
    const tabbableBefore = screen
      .getAllByRole("button", { hidden: true })
      .filter(el => el.tabIndex >= 0).length;

    await userEvent.click(chipRemoveControl(cosmos.label));

    // One fewer tabbable button, the removed chip's, and no replacement.
    expect(field()).toHaveAttribute("tabindex", "0");
    expect(
      screen
        .queryAllByRole("button", { hidden: true })
        .filter(el => el.tabIndex >= 0)
    ).toHaveLength(tabbableBefore - 1);
  });
});

// Spec: adornment-icon-sizing, "Stable ComboBox start adornment sizing
// reaches EDS icons only".
describe("start adornment sizing", () => {
  let errorSpy: jest.SpyInstance;
  beforeEach(() => {
    errorSpy = jest.spyOn(console, "error").mockImplementation();
  });
  afterEach(() => {
    errorSpy.mockRestore();
  });

  const sizeVarWarnings = () =>
    (errorSpy.mock.calls as unknown[][])
      .map(args => args.map(String).join(" "))
      .filter(msg => msg.includes("_sizeVar"));

  // Forwards every prop to the DOM, like a consumer layout component.
  const Forwarding = React.forwardRef<
    HTMLDivElement,
    React.ComponentProps<"div">
  >((props, ref) => <div ref={ref} data-testid="adornment" {...props} />);
  Forwarding.displayName = "Forwarding";

  const received: Record<string, unknown>[] = [];
  const SpyIcon = React.forwardRef<SVGSVGElement, Record<string, unknown>>(
    (props, ref) => {
      received.push(props);
      return <svg ref={ref} data-testid="spy-icon" />;
    }
  );
  SpyIcon.displayName = "SpyIcon";

  it("does not pass _sizeVar to a non-icon element", () => {
    render(
      <ComboBox
        label="Product"
        placeholder="Pick one"
        options={[]}
        startAdornment={<Forwarding>All</Forwarding>}
      />
    );
    const adornment = screen.getByTestId("adornment");
    expect(adornment).not.toHaveAttribute("_sizeVar");
    expect(adornment).toHaveClass(styles.startAdornment({ size: "md" }));
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("passes no _sizeVar to a Fragment start adornment", () => {
    render(
      <ComboBox
        label="Product"
        placeholder="Pick one"
        options={[]}
        startAdornment={
          <>
            <span data-testid="fragment-child">{"<"}</span>
          </>
        }
      />
    );
    expect(screen.getByTestId("fragment-child")).toBeInTheDocument();
    expect(sizeVarWarnings()).toEqual([]);
  });

  it("still passes _sizeVar to an EDS icon", () => {
    received.length = 0;
    render(
      <ComboBox
        label="Product"
        placeholder="Pick one"
        options={[]}
        startAdornment={<SpyIcon />}
      />
    );
    expect(screen.getByTestId("spy-icon")).toBeInTheDocument();
    expect(received.at(-1)?._sizeVar).toEqual(themeVars.input.icon.md);
  });
});

describe("option list", () => {
  it("applies menuProps to the listbox", async () => {
    const menuRef = React.createRef<HTMLDivElement>();
    const menuProps = {
      className: "consumer-list",
      "data-consumer": "list",
      style: { fontSize: "24px", padding: "4px" },
      ref: menuRef,
    } as React.ComponentPropsWithRef<"div">;
    render(
      <ComboBox
        label="Label"
        options={props.options}
        value={null}
        noOptionsLabel="No results"
        menuProps={menuProps}
      />
    );
    await userEvent.click(harness.dropdownButton);

    const listbox = harness.list!;
    expect(listbox).toHaveClass("consumer-list");
    expect(listbox).toHaveAttribute("data-consumer", "list");
    expect(listbox).toHaveStyle({ fontSize: "24px", padding: "4px" });
    expect(menuRef.current).toBe(listbox);
  });

  it("points the field's aria-controls at the listbox", async () => {
    render(template());
    await userEvent.click(harness.dropdownButton);

    const listbox = harness.list!;
    expect(listbox.id).not.toBe("");
    expect(harness.input).toHaveAttribute("aria-controls", listbox.id);
  });

  it("shows no list when there is nothing to show", async () => {
    render(<ComboBox label="Label" options={[]} value={null} />);
    await userEvent.click(harness.dropdownButton);

    expect(screen.getByRole("listbox", { hidden: true })).not.toBeVisible();
  });

  it("scrolls only the listbox when ArrowUp wraps a virtualized list to its end", async () => {
    // jsdom has no scrolling, so stand in for the browser's scrollTo and record
    // which elements were asked to scroll.
    const scrolled = new Set<Element>();
    const original = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "scrollTo"
    );
    Object.defineProperty(HTMLElement.prototype, "scrollTo", {
      configurable: true,
      writable: true,
      value(this: HTMLElement) {
        scrolled.add(this);
      },
    });
    try {
      const manyOptions = Array.from({ length: 50 }, (_, i) => ({
        label: `Option ${i}`,
        value: i,
      }));
      render(
        <ComboBox
          label="Label"
          options={manyOptions}
          value={null}
          virtualized
          noOptionsLabel="No results"
        />
      );
      await userEvent.click(harness.input);
      await userEvent.keyboard("{ArrowDown}");
      await userEvent.keyboard("{ArrowUp}");

      await waitFor(() => expect([...scrolled]).toEqual([harness.list]));
    } finally {
      if (original) {
        Object.defineProperty(HTMLElement.prototype, "scrollTo", original);
      } else {
        delete (HTMLElement.prototype as { scrollTo?: unknown }).scrollTo;
      }
    }
  });
});
