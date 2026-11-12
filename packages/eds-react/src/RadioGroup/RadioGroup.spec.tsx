import { fireEvent, render, screen, within } from "@testing-library/react";
import React from "react";
import Radio from "@epicgames/eds-react/Radio";
import RadioGroup from "@epicgames/eds-react/RadioGroup";
import {
  commonTests,
  renderControlled,
} from "../../../../tests/common-test-utils";
import { radioConstruction } from "../Radio/radioConstruction";
import { radioGroupConstruction } from "./radioGroupConstruction";

commonTests(
  <RadioGroup value="default">
    <Radio value="default" label="r1" />
    <Radio value="alt" label="r2" />
  </RadioGroup>
);
commonTests(
  <RadioGroup value="default">
    <Radio value="default" aria-label="r1" />
  </RadioGroup>
);

it("renders two radio elements", () => {
  renderControlled(
    <RadioGroup value="default">
      <Radio value="default" label="r1" />
      <Radio value="alt" label="r2" />
    </RadioGroup>
  );

  expect(screen.getAllByRole("radio").length).toEqual(2);
});

it("has one radio checked based on initial `value` prop", () => {
  renderControlled(
    <RadioGroup value="default">
      <Radio value="first" label="r1" />
      <Radio value="default" label="r2" data-testid="id" />
    </RadioGroup>
  );
  expect(within(screen.getByTestId("id")).getByRole("radio")).toBeChecked();
});

it("swaps the active radio item on click", () => {
  renderControlled(
    <RadioGroup value="default">
      <Radio data-testid="first" value="default" label="r1" />
      <Radio data-testid="second" value="alt" label="r2" />
    </RadioGroup>
  );
  const firstParent = screen.getByTestId("first");
  const secondParent = screen.getByTestId("second");
  expect(within(firstParent).getByRole("radio")).toBeChecked();
  expect(within(secondParent).getByRole("radio")).not.toBeChecked();
  fireEvent.click(within(screen.getByTestId("second")).getByRole("radio"));
  expect(within(firstParent).getByRole("radio")).not.toBeChecked();
  expect(within(secondParent).getByRole("radio")).toBeChecked();
});

describe("form tests", () => {
  it("correct input is checked", () => {
    render(
      <form data-testid="form">
        <RadioGroup value="x" name="test">
          <Radio value="x" label="option1" />
          <Radio value="y" label="option2" />
        </RadioGroup>
      </form>
    );
    const form = screen.getByTestId("form");
    // eslint-disable-next-line testing-library/no-node-access
    const input = form.querySelector("input");
    expect(new FormData(form as HTMLFormElement).get("test")).toEqual("x");
    expect(input).toBeChecked();
  });
  it("input is not checked", () => {
    render(
      <form data-testid="form">
        <RadioGroup value="0" name="test">
          <Radio value="1" label="option1" />
        </RadioGroup>
      </form>
    );
    const form = screen.getByTestId("form");
    // eslint-disable-next-line testing-library/no-node-access
    const input = form.querySelector("input");
    expect(new FormData(form as HTMLFormElement).get("test")).toEqual(null);
    expect(input).not.toBeChecked();
  });
});

describe("Radio prop tests", () => {
  it("buttonProps are passed correctly", () => {
    const className = "buttonProps-test";
    const title = "buttonProps-title";
    renderControlled(
      <RadioGroup value="default">
        <Radio buttonProps={{ className, title }} value="default" label="r1" />
      </RadioGroup>
    );
    expect(screen.getByRole("radio")).toHaveClass(className);
    expect(screen.getByRole("radio")).toHaveAttribute("title", title);
  });
});

describe("RadioGroup accessibility", () => {
  it("renders with aria-label", () => {
    render(
      <RadioGroup value="default" aria-label="Radio options">
        <Radio value="default" label="r1" />
      </RadioGroup>
    );
    expect(screen.getByRole("radiogroup")).toHaveAttribute(
      "aria-label",
      "Radio options"
    );
  });

  it("renders with aria-labelledby", () => {
    render(
      <>
        <span id="my-label">Radio group</span>
        <RadioGroup value="default" aria-labelledby="my-label">
          <Radio value="default" label="r1" />
        </RadioGroup>
      </>
    );
    expect(screen.getByRole("radiogroup")).toHaveAttribute(
      "aria-labelledby",
      "my-label"
    );
  });

  it("renders with visible label text", () => {
    render(
      <RadioGroup value="default" label="Choose an option">
        <Radio value="default" label="r1" />
      </RadioGroup>
    );
    expect(screen.getByText("Choose an option")).toBeInTheDocument();
  });
});

describe("RadioGroup label variant", () => {
  it("applies a different className on the label when labelVariant changes", () => {
    // The labelVariant prop drives the Text component variant used to
    // render the label. Compare the label classNames between headingXL
    // and the default to prove the prop reached the rendered element.
    const { unmount } = render(
      <RadioGroup value="default" label="Choose" labelVariant="headingXL">
        <Radio value="default" label="r1" />
      </RadioGroup>
    );
    const headingClass = screen.getByText("Choose").className;
    unmount();

    render(
      <RadioGroup value="default" label="Choose">
        <Radio value="default" label="r1" />
      </RadioGroup>
    );
    expect(headingClass).not.toBe(screen.getByText("Choose").className);
  });
});

describe("RadioGroup disabled state", () => {
  it("disables all radio items", () => {
    render(
      <RadioGroup value="default" disabled label="Options">
        <Radio value="first" label="r1" />
        <Radio value="second" label="r2" />
      </RadioGroup>
    );
    screen.getAllByRole("radio").forEach(radio => {
      expect(radio).toBeDisabled();
    });
  });
});

describe("RadioGroup size", () => {
  it("passes size to children so their className changes", () => {
    const { unmount } = render(
      <RadioGroup value="default" label="Options" size="lg">
        <Radio value="default" label="r1" />
      </RadioGroup>
    );
    const lgClass = screen.getByRole("radio").className;
    unmount();
    render(
      <RadioGroup value="default" label="Options">
        <Radio value="default" label="r1" />
      </RadioGroup>
    );
    expect(lgClass).not.toBe(screen.getByRole("radio").className);
  });
});

describe("Radio accessibility", () => {
  it("renders with aria-label when no label is provided", () => {
    renderControlled(
      <RadioGroup value="default">
        <Radio value="default" aria-label="Radio option" />
      </RadioGroup>
    );
    expect(screen.getByRole("radio")).toHaveAttribute(
      "aria-label",
      "Radio option"
    );
  });

  it("renders with custom aria-labelledby", () => {
    renderControlled(
      <RadioGroup value="default">
        <>
          <span id="my-radio-label">Custom label</span>
          <Radio value="default" aria-labelledby="my-radio-label" />
        </>
      </RadioGroup>
    );
    expect(screen.getByRole("radio")).toHaveAttribute(
      "aria-labelledby",
      "my-radio-label"
    );
  });

  it("renders with custom aria-describedby", () => {
    renderControlled(
      <RadioGroup value="default">
        <>
          <span id="my-desc">Description</span>
          <Radio value="default" label="Option" aria-describedby="my-desc" />
        </>
      </RadioGroup>
    );
    expect(screen.getByRole("radio")).toHaveAttribute(
      "aria-describedby",
      "my-desc"
    );
  });
});

describe("Radio description", () => {
  it("renders description with label", () => {
    renderControlled(
      <RadioGroup value="default">
        <Radio value="default" label="Option" description="Some description" />
      </RadioGroup>
    );
    expect(screen.getByText("Some description")).toBeInTheDocument();
  });

  it("associates description with aria-describedby", () => {
    renderControlled(
      <RadioGroup value="default">
        <Radio value="default" label="Option" description="Some description" />
      </RadioGroup>
    );
    const radio = screen.getByRole("radio");
    const describedBy = radio.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    const descEl = screen.getByText("Some description");
    expect(descEl.id).toBe(describedBy);
  });
});

describe("Radio size", () => {
  it("applies distinct classNames for lg vs default md size via the group", () => {
    // RadioGroup clones children and forces the group's size onto them,
    // so a Radio's own `size` prop is ignored inside a group. Set the size
    // at the group level to observe the class change.
    const { unmount } = renderControlled(
      <RadioGroup value="default" size="lg">
        <Radio value="default" label="Option" />
      </RadioGroup>
    );
    const lgClass = screen.getByRole("radio").className;
    unmount();
    renderControlled(
      <RadioGroup value="default">
        <Radio value="default" label="Option" />
      </RadioGroup>
    );
    expect(lgClass).not.toBe(screen.getByRole("radio").className);
  });

  it("renders with lg size and description", () => {
    renderControlled(
      <RadioGroup value="default">
        <Radio value="default" label="Option" description="Desc" size="lg" />
      </RadioGroup>
    );
    expect(screen.getByText("Desc")).toBeInTheDocument();
  });
});

describe("radioGroupConstruction conformance", () => {
  const sizes = ["lg", "md", "sm"] as const;

  it.each(sizes)("matches the rendered root for size=%s", size => {
    render(
      <RadioGroup value="default" label="Options" size={size}>
        <Radio value="default" label="r1" />
      </RadioGroup>
    );
    expect(screen.getByRole("radiogroup")).toHaveAttribute(
      "class",
      radioGroupConstruction.root({ size })
    );
  });

  it("matches the rendered label for a given labelVariant", () => {
    render(
      <RadioGroup value="default" label="Options" labelVariant="headingXL">
        <Radio value="default" label="r1" />
      </RadioGroup>
    );
    expect(screen.getByText("Options")).toHaveAttribute(
      "class",
      radioGroupConstruction.label({ labelVariant: "headingXL" })
    );
  });

  it("declares the Stack gap variable the root reads", () => {
    render(
      <RadioGroup value="default" label="Options">
        <Radio value="default" label="r1" />
      </RadioGroup>
    );
    // `vars.gap` is a `var(--name)` reference; the inline style sets `--name`.
    const customProperty = /^var\((--[^)]+)\)$/.exec(
      radioGroupConstruction.vars.gap
    )?.[1];
    expect(customProperty).toBeDefined();
    expect(
      screen.getByRole("radiogroup").style.getPropertyValue(customProperty!)
    ).not.toBe("");
  });
});

describe("radioConstruction conformance", () => {
  const sizes = ["lg", "md", "sm"] as const;

  /* eslint-disable testing-library/no-container, testing-library/no-node-access */
  it.each(sizes)(
    "matches the rendered root, container, and control at size=%s",
    size => {
      const { container } = render(
        <RadioGroup value="default" size={size}>
          <Radio value="default" label="Option" />
        </RadioGroup>
      );
      const control = screen.getByRole("radio");
      expect(control).toHaveAttribute(
        "class",
        radioConstruction.control({ size, hasLabel: true })
      );
      expect(control.parentElement).toHaveAttribute(
        "class",
        radioConstruction.container
      );
      const root = container.querySelector("label")?.parentElement;
      expect(root).toHaveAttribute("class", radioConstruction.root({ size }));
    }
  );

  it("matches the control with no label", () => {
    render(
      <RadioGroup value="default">
        <Radio value="default" aria-label="Option" />
      </RadioGroup>
    );
    expect(screen.getByRole("radio")).toHaveAttribute(
      "class",
      radioConstruction.control({ hasLabel: false })
    );
  });

  it("mounts the indicator only while checked, with data-state and data-disabled set", () => {
    render(
      <RadioGroup value="alt">
        <Radio value="default" label="Option" />
        <Radio value="alt" label="Option 2" />
      </RadioGroup>
    );
    const [unchecked, checked] = screen.getAllByRole("radio");
    expect(unchecked.firstElementChild).toBeNull();
    expect(checked.firstElementChild).toHaveAttribute(
      "class",
      radioConstruction.indicator
    );
    expect(checked.firstElementChild).toHaveAttribute("data-state", "checked");
    expect(checked.firstElementChild).toHaveAttribute("data-disabled", "false");
  });

  it("matches the composed label row, container, and text group", () => {
    const { container } = render(
      <RadioGroup value="default">
        <Radio value="default" label="Option" description="Desc" />
      </RadioGroup>
    );
    const labelWrapper = container.querySelector("label");
    expect(labelWrapper).toHaveAttribute(
      "class",
      radioConstruction.labelWrapper
    );
    expect(
      container.querySelector(`.${radioConstruction.container}`)
    ).toBeInTheDocument();
    expect(screen.getByText("Option").parentElement).toHaveAttribute(
      "class",
      radioConstruction.textGroup
    );
    expect(screen.getByText("Option")).toHaveAttribute(
      "class",
      radioConstruction.label()
    );
    expect(screen.getByText("Desc")).toHaveAttribute(
      "class",
      radioConstruction.description()
    );
  });

  it("applies the disabled class to the label and description", () => {
    render(
      <RadioGroup value="default" disabled>
        <Radio value="default" label="Option" description="Desc" />
      </RadioGroup>
    );
    expect(screen.getByText("Option")).toHaveAttribute(
      "class",
      radioConstruction.label({ disabled: true })
    );
    expect(screen.getByText("Desc")).toHaveAttribute(
      "class",
      radioConstruction.description({ disabled: true })
    );
  });

  it("declares the Stack gap variable the label row and text group read", () => {
    const { container } = render(
      <RadioGroup value="default">
        <Radio value="default" label="Option" description="Desc" />
      </RadioGroup>
    );
    const labelWrapper = container.querySelector("label");
    const textGroup = screen.getByText("Option").parentElement;
    // `vars.gap` is a `var(--name)` reference; the inline style sets `--name`.
    const customProperty = /^var\((--[^)]+)\)$/.exec(
      radioConstruction.vars.gap
    )?.[1];
    expect(customProperty).toBeDefined();
    expect(labelWrapper?.style.getPropertyValue(customProperty!)).not.toBe("");
    expect(textGroup?.style.getPropertyValue(customProperty!)).not.toBe("");
  });
  /* eslint-enable testing-library/no-container, testing-library/no-node-access */
});
