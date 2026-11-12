import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { commonTests } from "../../../../tests/common-test-utils";
import { type Option } from "../base/ComboBox";
import { mockOptions } from "../base/ComboBox/utils";
import { InlineSelect } from "./InlineSelect";

const template = (value: Option<number> | null) => (
  <InlineSelect
    label="Label"
    value={value}
    name="selections"
    options={mockOptions}
    placeholder="Placeholder text"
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
});
