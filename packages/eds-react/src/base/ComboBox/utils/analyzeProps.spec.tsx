import analyzeProps from "./analyzeProps";
import { mockOptions } from ".";

const props = {
  value: null,
  helperText: "Helper text",
  label: "Label text",
  name: "selections",
  placeholder: "Placeholder text",
  options: mockOptions,
  loadingLabel: "loading",
  noOptionsLabel: "no results",
};

describe("analyzeProps with single-selection ComboBox without selection", () => {
  const inputValue = "";
  const { hasSelection, hasSelectionNotDisabled, filteredOptions } =
    analyzeProps(props, {
      inputValue,
    });
  it("hasSelection is false", () => {
    expect(hasSelection).toBe(false);
  });
  it("hasSelectionNotDisabled is false", () => {
    expect(hasSelectionNotDisabled).toBe(false);
  });
  it("filteredOptions matches options prop", () => {
    expect(filteredOptions).toBe(props.options);
  });
});
describe("analyzeProps with single-selection ComboBox with selection", () => {
  const inputValue = "";
  const value = props.options[1];
  const {
    hasSelection,
    hasSelectionNotDisabled,
    displayValue,
    filteredOptions,
  } = analyzeProps(
    {
      ...props,
      value,
    },
    {
      inputValue,
    }
  );
  it("hasSelection is true", () => {
    expect(hasSelection).toBe(true);
  });
  it("hasSelectionNotDisabled is true", () => {
    expect(hasSelectionNotDisabled).toBe(true);
  });
  it("displayValue matches label of selected option", () => {
    expect(displayValue).toBe(value.label);
  });
  it("filteredOptions matches options prop", () => {
    expect(filteredOptions).toBe(props.options);
  });
});

describe("analyzeProps with searchable single-selection ComboBox with search text and no selection", () => {
  const inputValue = props.options[0].label.substring(
    0,
    props.options[0].label.length - 2
  );
  const {
    hasSelection,
    hasSelectionNotDisabled,
    displayValue,
    filteredOptions,
  } = analyzeProps(
    { ...props, searchable: true },
    {
      inputValue,
    }
  );
  it("hasSelection is false", () => {
    expect(hasSelection).toBe(false);
  });
  it("hasSelectionNotDisabled is false", () => {
    expect(hasSelectionNotDisabled).toBe(false);
  });
  it("displayValue matches inputValue", () => {
    expect(displayValue).toBe(inputValue);
  });
  it("filteredOptions includes only the option which should be found", () => {
    expect(filteredOptions).toStrictEqual([props.options[0]]);
  });
});

describe("analyzeProps with searchable single-selection ComboBox with search text and a selection", () => {
  const inputValue = props.options[0].label.substring(
    0,
    props.options[0].label.length - 2
  );
  const value = props.options[1];
  const {
    hasSelection,
    hasSelectionNotDisabled,
    displayValue,
    filteredOptions,
  } = analyzeProps(
    { ...props, searchable: true, value },
    {
      inputValue,
    }
  );
  it("hasSelection is true", () => {
    expect(hasSelection).toBe(true);
  });
  it("hasSelectionNotDisable is true", () => {
    expect(hasSelectionNotDisabled).toBe(true);
  });
  it("displayValue matches inputValue", () => {
    expect(displayValue).toBe(inputValue);
  });
  it("filteredOptions includes only the option which should be found", () => {
    expect(filteredOptions).toStrictEqual([props.options[0]]);
  });
});

describe("analyzeProps with searchable single-selection ComboBox without search text and a selection", () => {
  const inputValue = props.options[1].label;
  const value = props.options[1];
  const { hasSelection, displayValue, filteredOptions } = analyzeProps(
    { ...props, searchable: true, value },
    {
      inputValue,
    }
  );
  it("hasSelection is true", () => {
    expect(hasSelection).toBe(true);
  });
  it("displayValue matches inputValue", () => {
    expect(displayValue).toBe(inputValue);
  });
  it("filteredOptions includes all options", () => {
    expect(filteredOptions).toEqual(props.options);
  });
});

describe("analyzeProps with multi-selection ComboBox without selection", () => {
  const inputValue = "";
  const {
    hasSelection,
    hasSelectionNotDisabled,
    displayValue,
    selectionStatus,
    filteredOptions,
  } = analyzeProps(
    // @ts-ignore
    { ...props, multiple: true, value: [] },
    {
      inputValue,
    }
  );
  it('selectionStatus is "none"', () => {
    expect(selectionStatus).toBe("none");
  });
  it("hasSelection is false", () => {
    expect(hasSelection).toBe(false);
  });
  it("hasSelectionNotDisabled is false", () => {
    expect(hasSelectionNotDisabled).toBe(false);
  });
  it("displayValue is undefined", () => {
    expect(displayValue).toBe(undefined);
  });
  it("filteredOptions matches options prop", () => {
    expect(filteredOptions).toBe(props.options);
  });
});
describe("analyzeProps with multi-selection ComboBox with selection", () => {
  const inputValue = "";
  const value = [props.options[1]];
  const {
    hasSelection,
    hasSelectionNotDisabled,
    displayValue,
    selectionStatus,
    filteredOptions,
  } = analyzeProps(
    // @ts-ignore
    { ...props, multiple: true, value },
    {
      inputValue,
    }
  );
  it('selectionStatus is "some"', () => {
    expect(selectionStatus).toBe("some");
  });
  it("hasSelection is true", () => {
    expect(hasSelection).toBe(true);
  });
  it("hasSelectionNotDisabled is true", () => {
    expect(hasSelectionNotDisabled).toBe(true);
  });
  it("displayValue is undefined", () => {
    expect(displayValue).toBe(undefined);
  });
  it("filteredOptions matches options prop", () => {
    expect(filteredOptions).toBe(props.options);
  });
});

describe("analyzeProps with multi-selection ComboBox with all selected", () => {
  const inputValue = "";
  const value = props.options;
  const {
    hasSelection,
    hasSelectionNotDisabled,
    displayValue,
    selectionStatus,
    filteredOptions,
  } = analyzeProps(
    // @ts-ignore
    { ...props, multiple: true, value },
    {
      inputValue,
    }
  );
  it('selectionStatus is "all"', () => {
    expect(selectionStatus).toBe("all");
  });
  it("hasSelection is true", () => {
    expect(hasSelection).toBe(true);
  });
  it("hasSelectionNotDisabled is true", () => {
    expect(hasSelectionNotDisabled).toBe(true);
  });
  it("displayValue is undefined", () => {
    expect(displayValue).toBe(undefined);
  });
  it("filteredOptions matches options prop", () => {
    expect(filteredOptions).toBe(props.options);
  });
});

describe("analyzeProps with searchable multi-selection ComboBox with search text and no selection", () => {
  const inputValue = props.options[1].label.substring(
    0,
    props.options[1].label.length - 2
  );
  const {
    hasSelection,
    hasSelectionNotDisabled,
    displayValue,
    filteredOptions,
  } = analyzeProps(
    // @ts-ignore
    { ...props, searchable: true, multiple: true },
    {
      inputValue,
    }
  );
  it("hasSelection is false", () => {
    expect(hasSelection).toBe(false);
  });
  it("hasSelectionNotDisabled is false", () => {
    expect(hasSelectionNotDisabled).toBe(false);
  });
  it("displayValue matches inputValue", () => {
    expect(displayValue).toBe(inputValue);
  });
  it("filteredOptions includes only the option which should be found", () => {
    expect(filteredOptions).toStrictEqual([props.options[1]]);
  });
});

describe("analyzeProps with searchable multi-selection ComboBox with search text and a selection", () => {
  const inputValue = props.options[0].label.substring(
    0,
    props.options[0].label.length - 2
  );
  const value = [props.options[1]];
  const { hasSelection, displayValue, filteredOptions } = analyzeProps(
    // @ts-ignore
    { ...props, searchable: true, multiple: true, value },
    {
      inputValue,
    }
  );
  it("hasSelection is true", () => {
    expect(hasSelection).toBe(true);
  });
  it("displayValue matches inputValue", () => {
    expect(displayValue).toBe(inputValue);
  });
  it("filteredOptions includes only the option which should be found", () => {
    expect(filteredOptions).toStrictEqual([props.options[0]]);
  });
});

describe("analyzeProps with searchable multi-selection ComboBox without search text and a selection", () => {
  const value = [props.options[1]];
  const { hasSelection, displayValue, filteredOptions } = analyzeProps(
    // @ts-ignore
    { ...props, searchable: true, multiple: true, value },
    {
      inputValue: "",
    }
  );
  it("hasSelection is true", () => {
    expect(hasSelection).toBe(true);
  });
  it("displayValue is empty", () => {
    expect(displayValue).toBe("");
  });
  it("filteredOptions includes all options", () => {
    expect(filteredOptions).toEqual(props.options);
  });
});

describe("analyzeProps with loading=true", () => {
  const inputValue = "";
  const value = props.options[1];
  const { hasSelection, displayValue, filteredOptions } = analyzeProps(
    {
      ...props,
      value,
      loading: true,
    },
    {
      inputValue,
    }
  );
  it("hasSelection is true", () => {
    expect(hasSelection).toBe(true);
  });
  it("displayValue matches label of selected option", () => {
    expect(displayValue).toBe(value.label);
  });
  it("filteredOptions is an empty array", () => {
    expect(filteredOptions).toHaveLength(0);
  });
});

describe("analyzeProps with single-selection ComboBox with disabled selected value", () => {
  const value = props.options[7];
  const {
    hasSelection,
    hasSelectionNotDisabled,
    displayValue,
    filteredOptions,
  } = analyzeProps(
    // @ts-ignore
    { ...props, searchable: true, value },
    {
      inputValue: "",
    }
  );
  it("hasSelection is true", () => {
    expect(hasSelection).toBe(true);
  });
  it("hasSelectionNotDisabled is false", () => {
    expect(hasSelectionNotDisabled).toBe(false);
  });
  it("displayValue is empty", () => {
    expect(displayValue).toBe("");
  });
  it("filteredOptions includes all options", () => {
    expect(filteredOptions).toEqual(props.options);
  });
});

describe("analyzeProps with multi-selection ComboBox with disabled selected value", () => {
  const value = [props.options[7]];
  const {
    hasSelection,
    hasSelectionNotDisabled,
    displayValue,
    filteredOptions,
  } = analyzeProps(
    // @ts-ignore
    { ...props, searchable: true, multiple: true, value },
    {
      inputValue: "",
    }
  );
  it("hasSelection is true", () => {
    expect(hasSelection).toBe(true);
  });
  it("hasSelectionNotDisabled is false", () => {
    expect(hasSelectionNotDisabled).toBe(false);
  });
  it("displayValue is empty", () => {
    expect(displayValue).toBe("");
  });
  it("filteredOptions includes all options", () => {
    expect(filteredOptions).toEqual(props.options);
  });
});

describe("analyzeProps with dividers - removes orphaned dividers", () => {
  describe("when search results in no matching options", () => {
    const inputValue = "nonexistent";
    const optionsWithDivider = [
      ...mockOptions.slice(0, 3),
      { divider: true },
      ...mockOptions.slice(3, 5),
    ];
    const { filteredOptions } = analyzeProps(
      // @ts-ignore
      { ...props, searchable: true, options: optionsWithDivider },
      { inputValue }
    );
    it("removes dividers when no options match", () => {
      expect(filteredOptions).toHaveLength(0);
      expect(filteredOptions.some(opt => "divider" in opt)).toBe(false);
    });
  });

  describe("when only one option matches search", () => {
    const inputValue = mockOptions[0].label;
    const optionsWithDivider = [
      mockOptions[0],
      { divider: true },
      mockOptions[1],
      mockOptions[2],
    ];
    const { filteredOptions } = analyzeProps(
      // @ts-ignore
      { ...props, searchable: true, options: optionsWithDivider },
      { inputValue }
    );
    it("removes divider when only one option remains", () => {
      expect(filteredOptions).toHaveLength(1);
      expect(filteredOptions[0]).toEqual(mockOptions[0]);
      expect(filteredOptions.some(opt => "divider" in opt)).toBe(false);
    });
  });

  describe("when divider is at the beginning", () => {
    const inputValue = "";
    const optionsWithDivider = [
      { divider: true },
      mockOptions[0],
      mockOptions[1],
    ];
    const { filteredOptions } = analyzeProps(
      // @ts-ignore
      { ...props, searchable: true, options: optionsWithDivider },
      { inputValue }
    );
    it("removes leading divider", () => {
      expect(filteredOptions).toHaveLength(2);
      expect(filteredOptions[0]).toEqual(mockOptions[0]);
      expect(filteredOptions.some(opt => "divider" in opt)).toBe(false);
    });
  });

  describe("when divider is at the end", () => {
    const inputValue = "";
    const optionsWithDivider = [
      mockOptions[0],
      mockOptions[1],
      { divider: true },
    ];
    const { filteredOptions } = analyzeProps(
      // @ts-ignore
      { ...props, searchable: true, options: optionsWithDivider },
      { inputValue }
    );
    it("removes trailing divider", () => {
      expect(filteredOptions).toHaveLength(2);
      expect(filteredOptions[1]).toEqual(mockOptions[1]);
      expect(filteredOptions.some(opt => "divider" in opt)).toBe(false);
    });
  });

  describe("when divider separates two groups of options", () => {
    const inputValue = "";
    const optionsWithDivider = [
      mockOptions[0],
      mockOptions[1],
      { divider: true },
      mockOptions[2],
      mockOptions[3],
    ];
    const { filteredOptions } = analyzeProps(
      // @ts-ignore
      { ...props, searchable: true, options: optionsWithDivider },
      { inputValue }
    );
    it("keeps divider between option groups", () => {
      expect(filteredOptions).toHaveLength(5);
      expect(filteredOptions[2]).toEqual({ divider: true });
    });
  });

  describe("when consecutive dividers exist", () => {
    const inputValue = "";
    const optionsWithDividers = [
      mockOptions[0],
      { divider: true },
      { divider: true },
      mockOptions[1],
    ];
    const { filteredOptions } = analyzeProps(
      // @ts-ignore
      { ...props, searchable: true, options: optionsWithDividers },
      { inputValue }
    );
    it("removes consecutive dividers", () => {
      expect(filteredOptions).toHaveLength(2);
      expect(filteredOptions[0]).toEqual(mockOptions[0]);
      expect(filteredOptions[1]).toEqual(mockOptions[1]);
      expect(filteredOptions.some(opt => "divider" in opt)).toBe(false);
    });
  });
});

describe("analyzeProps with searchable multi-select singleLine - filter guard", () => {
  const selectedValues = [mockOptions[0], mockOptions[1]];
  const commaSeparatedText = selectedValues
    .map(({ label }) => label)
    .join(", ");

  it("does not filter when inputValue matches comma-separated display text", () => {
    const { filteredOptions } = analyzeProps(
      // @ts-ignore
      {
        ...props,
        searchable: true,
        multiple: true,
        singleLine: true,
        value: selectedValues,
      },
      { inputValue: commaSeparatedText }
    );
    expect(filteredOptions).toEqual(props.options);
  });

  it("filters normally when inputValue does not match display text", () => {
    const { filteredOptions } = analyzeProps(
      // @ts-ignore
      {
        ...props,
        searchable: true,
        multiple: true,
        singleLine: true,
        value: selectedValues,
      },
      { inputValue: "Drake" }
    );
    expect(filteredOptions).toStrictEqual([mockOptions[2]]);
  });

  it("filters by text after last comma when user searches inline", () => {
    const { filteredOptions } = analyzeProps(
      // @ts-ignore
      {
        ...props,
        searchable: true,
        multiple: true,
        singleLine: true,
        value: selectedValues,
      },
      { inputValue: `${commaSeparatedText}, Drake` }
    );
    expect(filteredOptions).toStrictEqual([mockOptions[2]]);
  });

  it("shows all options when inputValue ends with trailing comma", () => {
    const { filteredOptions } = analyzeProps(
      // @ts-ignore
      {
        ...props,
        searchable: true,
        multiple: true,
        singleLine: true,
        value: selectedValues,
      },
      { inputValue: `${commaSeparatedText}, ` }
    );
    expect(filteredOptions).toEqual(props.options);
  });
});
