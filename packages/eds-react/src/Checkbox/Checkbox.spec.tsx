import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Checkbox from "@eds/react/Checkbox";
import {
  commonTests,
  renderControlled,
} from "../../../../tests/common-test-utils";

commonTests(<Checkbox label="Label" checked />);
commonTests(<Checkbox aria-label="Checkbox with no label" checked />);

const harness = {
  get checkbox() {
    return screen.getByRole("checkbox");
  },
};

it("works as controlled component", async () => {
  const { onChange } = renderControlled(
    <Checkbox
      label="Label"
      checked={false}
      id="checkboxId"
      name="checkboxName"
      value="checkboxValue"
    />
  );

  expect(harness.checkbox).toHaveAttribute("aria-checked", "false");
  expect(harness.checkbox).toHaveAttribute("data-state", "unchecked");
  expect(harness.checkbox).not.toBeChecked();

  await userEvent.click(harness.checkbox);

  expect(harness.checkbox).toHaveAttribute("aria-checked", "true");
  expect(harness.checkbox).toHaveAttribute("data-state", "checked");
  expect(harness.checkbox).toBeChecked();

  await userEvent.click(harness.checkbox);

  expect(harness.checkbox).toHaveAttribute("aria-checked", "false");
  expect(harness.checkbox).toHaveAttribute("data-state", "unchecked");
  expect(harness.checkbox).not.toBeChecked();

  expect(harness.checkbox).toHaveValue("checkboxValue");

  expect(onChange).toHaveBeenCalledTimes(2);
  expect(onChange).toHaveBeenNthCalledWith(1, true);
  expect(onChange).toHaveBeenNthCalledWith(2, false);
});

describe("prop tests", () => {
  it("buttonProps are passed correctly", () => {
    const className = "buttonProps-test";
    const title = "buttonProps-title";
    render(<Checkbox checked buttonProps={{ className, title }} />);
    expect(harness.checkbox).toHaveClass(className);
    expect(harness.checkbox).toHaveAttribute("title", title);
  });
});

describe("accessibility", () => {
  it("uses aria-labelledby when label is provided", () => {
    render(<Checkbox label="My label" />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("aria-labelledby");
  });

  it("uses aria-label when provided", () => {
    render(<Checkbox aria-label="My checkbox" />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("aria-label", "My checkbox");
  });

  it("uses custom aria-labelledby when provided", () => {
    render(
      <>
        <span id="custom-label">Custom</span>
        <Checkbox aria-labelledby="custom-label" />
      </>
    );
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("aria-labelledby", "custom-label");
  });

  it("uses aria-describedby when description is provided with label", () => {
    render(<Checkbox label="My label" description="My description" />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("aria-describedby");
  });

  it("uses custom aria-describedby when provided", () => {
    render(
      <>
        <span id="custom-desc">Description</span>
        <Checkbox label="My label" aria-describedby="custom-desc" />
      </>
    );
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("aria-describedby", "custom-desc");
  });

  it("is hidden with aria-hidden", () => {
    const { container } = render(<Checkbox aria-hidden />);
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstChild).toHaveAttribute("aria-hidden");
  });
});

describe("size variants", () => {
  it("applies distinct classNames for lg vs default md size", () => {
    const { unmount } = render(<Checkbox label="Label" size="lg" />);
    const lgClass = screen.getByRole("checkbox").className;
    unmount();
    render(<Checkbox label="Label" />);
    expect(lgClass).not.toBe(screen.getByRole("checkbox").className);
  });

  it("renders description with label", () => {
    render(<Checkbox label="Label" description="Description text" />);
    expect(screen.getByText("Description text")).toBeInTheDocument();
  });

  it("renders description with lg size", () => {
    render(<Checkbox label="Label" description="Description text" size="lg" />);
    expect(screen.getByText("Description text")).toBeInTheDocument();
  });
});

describe("disabled state", () => {
  it("renders as disabled", () => {
    render(<Checkbox label="Label" disabled />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeDisabled();
  });
});

describe("form tests", () => {
  it("input is checked", () => {
    render(
      <form data-testid="form">
        <Checkbox
          checked
          name="termsAccepted"
          value="termsAcceptedValue"
          label="Accept terms"
        />
      </form>
    );
    const form = screen.getByTestId("form");
    // eslint-disable-next-line testing-library/no-node-access
    const input = form.querySelector("input");
    const formData = new FormData(form as HTMLFormElement);
    expect(formData.get("termsAccepted")).toEqual("termsAcceptedValue");
    expect(input).toBeChecked();
  });
  it("input is not checked", () => {
    render(
      <form data-testid="form">
        <Checkbox
          checked={false}
          name="termsAccepted"
          value="termsAcceptedValue"
          label="Accept terms"
        />
      </form>
    );
    const form = screen.getByTestId("form");
    // eslint-disable-next-line testing-library/no-node-access
    const input = screen.getByTestId("form").querySelector("input");
    const formData = new FormData(form as HTMLFormElement);
    expect(formData.get("termsAccepted")).toEqual(null);
    expect(input).not.toBeChecked();
  });
});
