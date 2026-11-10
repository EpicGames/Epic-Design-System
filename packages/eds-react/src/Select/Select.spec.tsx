import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Select from "@epicgames/eds-react/Select";
import { commonTests } from "../../../../tests/common-test-utils";
import {
  chipBody,
  chipRemoveControl,
} from "../base/ComboBox/ComboBox.testUtils";
import { type Option } from "../base/ComboBox";
import { mockOptions } from "../base/ComboBox/utils";

const template = (value: Option<number> | null) => (
  <Select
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

const harness = {
  get list() {
    return screen.queryByRole<HTMLDivElement>("listbox");
  },
};

describe("keyboard control tests", () => {
  it("list is opened with down arrow if focused", async () => {
    render(template(null));

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[ArrowDown]");

    expect(harness.list).toBeInTheDocument();
  });
  it("list is opened with enter if focused", async () => {
    render(template(null));

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[Enter]");

    expect(harness.list).toBeInTheDocument();
  });
  it("list is opened with space if focused", async () => {
    render(template(null));

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[Space]");

    expect(harness.list).toBeInTheDocument();
  });
  it("pressing enter inside list doesn't submit a form", async () => {
    const onSubmit = jest.fn();
    render(<form onSubmit={onSubmit}>{template(mockOptions[0])}</form>);

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[ArrowDown]");
    await userEvent.keyboard("[Enter]");

    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("list is closed with esc", async () => {
    render(template(null));

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[ArrowDown]");

    expect(harness.list).toBeInTheDocument();

    await userEvent.keyboard("[Escape]");

    expect(harness.list).not.toBeInTheDocument();
  });
});

describe("optional label", () => {
  it("renders without a label when aria-label is provided via inputProps", () => {
    render(
      <Select
        value={null}
        options={mockOptions}
        placeholder="Placeholder text"
        inputProps={{ "aria-label": "Choose an item" }}
      />
    );
    expect(screen.queryByText("Label text")).not.toBeInTheDocument();
  });
});

describe("typeahead tests", () => {
  it("typing a character opens listbox and focuses matching option", async () => {
    render(template(null));

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("C");

    expect(harness.list).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Creatures of the cosmos" })
    ).toHaveAttribute("data-focus", "true");
  });

  it("typing multiple characters in quick succession matches full string", async () => {
    render(template(null));

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("Th");

    expect(harness.list).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "The cosmos awaits" })
    ).toHaveAttribute("data-focus", "true");
  });

  it("typing same character repeatedly cycles through matches", async () => {
    render(template(null));

    await userEvent.keyboard("[Tab]");

    // First "T" — matches "The cosmos awaits" (index 0)
    await userEvent.keyboard("T");
    expect(
      screen.getByRole("option", { name: "The cosmos awaits" })
    ).toHaveAttribute("data-focus", "true");

    // Second "T" — cycles to "The ash of stellar alchemy" (index 5)
    await userEvent.keyboard("T");
    expect(
      screen.getByRole("option", { name: "The ash of stellar alchemy" })
    ).toHaveAttribute("data-focus", "true");

    // Third "T" — skips disabled "The universe vastness..." and wraps to "The cosmos awaits"
    await userEvent.keyboard("T");
    expect(
      screen.getByRole("option", {
        name: "The cosmos awaits",
      })
    ).toHaveAttribute("data-focus", "true");
  });

  it("typeahead does not activate when disabled", async () => {
    render(
      <Select
        disabled
        value={null}
        label="Label text"
        options={mockOptions}
        placeholder="Placeholder text"
      />
    );

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("C");

    expect(harness.list).not.toBeInTheDocument();
  });

  it("typeahead does not activate when readOnly", async () => {
    render(
      <Select
        readOnly
        value={mockOptions[0]}
        label="Label text"
        options={mockOptions}
        placeholder="Placeholder text"
      />
    );

    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("C");

    expect(harness.list).not.toBeInTheDocument();
  });

  it("typeahead skips disabled options", async () => {
    render(template(null));

    await userEvent.keyboard("[Tab]");

    // Type "T" three times — should cycle through non-disabled T options and skip the disabled one
    await userEvent.keyboard("T");
    await userEvent.keyboard("T");
    await userEvent.keyboard("T");

    expect(harness.list).toBeInTheDocument();
    // Should wrap back to first T match, skipping disabled "The universe vastness..."
    expect(
      screen.getByRole("option", { name: "The cosmos awaits" })
    ).toHaveAttribute("data-focus", "true");
  });
});

describe("pointer control tests", () => {
  const multiTemplate = (
    value: Option<number>[],
    overrides: Partial<React.ComponentProps<typeof Select<number, true>>> = {}
  ) => (
    <Select<number, true>
      multiple
      value={value}
      label="Label text"
      options={mockOptions}
      placeholder="Placeholder text"
      removeLabel="remove"
      {...overrides}
    />
  );

  it("opens the list when a selection chip is clicked", async () => {
    const onChange = jest.fn();
    render(multiTemplate([mockOptions[0], mockOptions[2]], { onChange }));
    expect(harness.list).not.toBeInTheDocument();

    await userEvent.click(chipBody(mockOptions[0].label));

    expect(harness.list).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("removes a chip without opening the list when its remove control is clicked", async () => {
    const onChange = jest.fn();
    const { rerender } = render(
      multiTemplate([mockOptions[0], mockOptions[2]], { onChange })
    );

    await userEvent.click(chipRemoveControl(mockOptions[0].label));

    expect(onChange).toHaveBeenCalledWith([mockOptions[2]]);
    expect(harness.list).not.toBeInTheDocument();

    rerender(multiTemplate([mockOptions[2]], { onChange }));
    expect(
      screen.queryByRole("button", {
        name: `${mockOptions[0].label}, remove`,
      })
    ).not.toBeInTheDocument();
  });

  it("opens the list from a chip on the last row once the chips wrap", async () => {
    // Enough selections that the chips no longer fit on one line.
    const wrapped = mockOptions.slice(0, 6);
    render(multiTemplate(wrapped));

    await userEvent.click(chipBody(wrapped[wrapped.length - 1].label));

    expect(harness.list).toBeInTheDocument();
  });

  // spec: combobox-selection-removal-focus. Uncontrolled, so the removal
  // really empties the field and unmounts the group focus was sitting on.
  it("returns focus to the field when the last chip is removed", async () => {
    render(
      <Select<number, true>
        multiple
        defaultValue={[mockOptions[0]]}
        label="Label text"
        options={mockOptions}
        placeholder="Placeholder text"
        removeLabel="remove"
      />
    );

    await userEvent.click(chipRemoveControl(mockOptions[0].label));

    expect(screen.getByRole("combobox", { hidden: true })).toHaveFocus();
    expect(document.body).not.toHaveFocus();
  });
});
