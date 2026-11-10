import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Checkbox from "@epicgames/eds-react/Checkbox";
import {
  commonTests,
  renderControlled,
} from "../../../../tests/common-test-utils";
import { checkboxConstruction } from "./checkboxConstruction";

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

describe("checkboxConstruction conformance", () => {
  const sizes = ["lg", "md", "sm"] as const;

  /* eslint-disable testing-library/no-container, testing-library/no-node-access */
  it.each(sizes)("matches the rendered root for size=%s", size => {
    const { container } = render(
      <Checkbox label="Label" checked={false} size={size} />
    );
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      checkboxConstruction.root({ size })
    );
  });

  it.each(sizes)("matches the rendered root for noLabel at size=%s", size => {
    const { container } = render(
      <Checkbox aria-label="No label" checked={false} size={size} />
    );
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      checkboxConstruction.root({ size, noLabel: true })
    );
  });

  it.each(sizes)(
    "matches the rendered checkboxContainer and checkbox at size=%s, labelled or not",
    size => {
      const { unmount } = render(
        <Checkbox label="Label" checked={false} size={size} />
      );
      const labelledCheckbox = screen.getByRole("checkbox");
      expect(labelledCheckbox).toHaveAttribute(
        "class",
        checkboxConstruction.checkbox({ size })
      );
      expect(labelledCheckbox.parentElement).toHaveAttribute(
        "class",
        checkboxConstruction.checkboxContainer({ size })
      );
      unmount();

      render(<Checkbox aria-label="No label" checked={false} size={size} />);
      const unlabelledCheckbox = screen.getByRole("checkbox");
      expect(unlabelledCheckbox).toHaveAttribute(
        "class",
        checkboxConstruction.checkbox({ size })
      );
      expect(unlabelledCheckbox.parentElement).toHaveAttribute(
        "class",
        checkboxConstruction.checkboxContainer({ size })
      );
    }
  );

  it.each([true, false])(
    "matches the rendered iconWrapper and icon when checked (labelled=%s)",
    hasLabel => {
      render(
        <Checkbox
          {...(hasLabel ? { label: "Label" } : { "aria-label": "Checked" })}
          checked
        />
      );
      const checkbox = screen.getByRole("checkbox");
      // `base/Checkbox` renders the Indicator only once checked or
      // indeterminate, so it is the checkbox button's only child here.
      const iconWrapper = checkbox.firstElementChild;
      expect(iconWrapper).toHaveAttribute(
        "class",
        checkboxConstruction.iconWrapper
      );
      const icon = iconWrapper?.firstElementChild;
      expect(icon).toHaveAttribute("class", checkboxConstruction.icon);
    }
  );

  it.each(sizes)(
    "matches the composed label row, textStack, and label at size=%s",
    size => {
      const { container } = render(
        <Checkbox label="Label" checked={false} size={size} />
      );
      const labelWrapper = container.querySelector("label");
      expect(labelWrapper).toHaveAttribute(
        "class",
        checkboxConstruction.labelWrapper
      );
      const labelText = screen.getByText("Label");
      expect(labelText).toHaveAttribute(
        "class",
        checkboxConstruction.label({ size })
      );
      expect(labelText.parentElement).toHaveAttribute(
        "class",
        checkboxConstruction.textStack
      );
    }
  );

  it.each(sizes)("matches the rendered description at size=%s", size => {
    render(
      <Checkbox
        label="Label"
        description="Description"
        checked={false}
        size={size}
      />
    );
    expect(screen.getByText("Description")).toHaveAttribute(
      "class",
      checkboxConstruction.description({ size })
    );
  });

  it("sets data-state on the checkbox to reflect checked, unchecked, and indeterminate", () => {
    const { rerender } = render(
      <Checkbox aria-label="State" checked={false} />
    );
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("data-state", "unchecked");

    rerender(<Checkbox aria-label="State" checked />);
    expect(checkbox).toHaveAttribute("data-state", "checked");

    rerender(<Checkbox aria-label="State" checked="indeterminate" />);
    expect(checkbox).toHaveAttribute("data-state", "indeterminate");
  });

  it("declares the Stack gap variable the label row and text stack read", () => {
    render(
      <Checkbox label="Label" description="Description" checked={false} />
    );
    const labelWrapper = screen.getByText("Label").closest("label");
    const textStack = screen.getByText("Label").parentElement;
    // `vars.gap` is a `var(--name)` reference; the inline style sets `--name`.
    const customProperty = /^var\((--[^)]+)\)$/.exec(
      checkboxConstruction.vars.gap
    )?.[1];
    expect(customProperty).toBeDefined();
    expect(labelWrapper?.style.getPropertyValue(customProperty!)).not.toBe("");
    expect(textStack?.style.getPropertyValue(customProperty!)).not.toBe("");
  });
  /* eslint-enable testing-library/no-container, testing-library/no-node-access */
});
