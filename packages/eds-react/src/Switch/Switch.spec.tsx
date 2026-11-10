import userEvent from "@testing-library/user-event";
import React from "react";
import { render, screen } from "@testing-library/react";
import Switch from "@epicgames/eds-react/Switch";
import {
  commonTests,
  renderControlled,
} from "../../../../tests/common-test-utils";
import { switchConstruction, switchOwnClasses } from "./switchConstruction";

commonTests(<Switch label="Label" checked={false} />);
commonTests(<Switch aria-label="Switch with no label" checked={false} />);

const harness = {
  get switch() {
    return screen.getByRole("switch");
  },
};

it("swaps the state on click", async () => {
  const { onChange } = renderControlled(
    <Switch checked={false} label="label" />
  );
  expect(harness.switch).not.toBeChecked();

  await userEvent.click(harness.switch);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenLastCalledWith(true);
  expect(harness.switch).toBeChecked();

  await userEvent.click(harness.switch);
  expect(onChange).toHaveBeenCalledTimes(2);
  expect(onChange).toHaveBeenLastCalledWith(false);
  expect(harness.switch).not.toBeChecked();
});

describe("prop tests", () => {
  it("buttonProps are passed correctly", () => {
    const className = "buttonProps-test";
    const title = "buttonProps-title";
    render(<Switch checked buttonProps={{ className, title }} />);
    expect(harness.switch).toHaveClass(className);
    expect(harness.switch).toHaveAttribute("title", title);
  });
});

describe("form tests", () => {
  it("input is checked", () => {
    render(
      <form data-testid="form">
        <Switch checked name="test" label="label" />
      </form>
    );
    const form = screen.getByTestId("form");
    // eslint-disable-next-line testing-library/no-node-access
    const input = form.querySelector("input");
    expect(new FormData(form as HTMLFormElement).get("test")).toEqual("on");
    expect(input).toBeChecked();
  });
  it("input is not checked", () => {
    render(
      <form data-testid="form">
        <Switch checked={false} name="test" label="label" />
      </form>
    );
    const form = screen.getByTestId("form");
    // eslint-disable-next-line testing-library/no-node-access
    const input = screen.getByTestId("form").querySelector("input");
    expect(new FormData(form as HTMLFormElement).get("test")).toEqual(null);
    expect(input).not.toBeChecked();
  });
});

describe("label variants", () => {
  it("renders with label text", () => {
    render(<Switch label="My Switch" checked={false} />);
    expect(screen.getByText("My Switch")).toBeInTheDocument();
  });

  it("renders without label using aria-label", () => {
    render(<Switch aria-label="Toggle feature" checked={false} />);
    expect(harness.switch).toHaveAttribute("aria-label", "Toggle feature");
  });

  it("renders without label using aria-labelledby", () => {
    render(
      <>
        <span id="external-label">External Label</span>
        <Switch aria-labelledby="external-label" checked={false} />
      </>
    );
    expect(harness.switch).toHaveAttribute("aria-labelledby", "external-label");
  });

  it("renders with label as number 0", () => {
    render(<Switch label={0} checked={false} />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});

describe("size variants", () => {
  it("renders with size sm and applies a different class than default", () => {
    const { container: smContainer } = render(
      <Switch label="Small" size="sm" checked={false} />
    );
    const { container: defaultContainer } = render(
      <Switch label="Medium" checked={false} />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const smRoot = smContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(smRoot).toBeInTheDocument();
    expect(smRoot.className).not.toBe(defaultRoot.className);
  });

  it("renders with size lg and applies a different class than default", () => {
    const { container: lgContainer } = render(
      <Switch label="Large" size="lg" checked={false} />
    );
    const { container: defaultContainer } = render(
      <Switch label="Medium" checked={false} />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const lgRoot = lgContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(lgRoot).toBeInTheDocument();
    expect(lgRoot.className).not.toBe(defaultRoot.className);
  });
});

describe("disabled state", () => {
  it("sets aria-disabled on wrapper", () => {
    const { container } = render(
      <Switch label="Disabled" disabled checked={false} />
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstChild).toHaveAttribute("aria-disabled", "true");
  });

  it("disables the switch button", () => {
    render(<Switch label="Disabled" disabled checked={false} />);
    expect(harness.switch).toBeDisabled();
  });

  it("does not call onChange when disabled", async () => {
    const onChange = jest.fn();
    render(
      <Switch label="Disabled" disabled checked={false} onChange={onChange} />
    );
    await userEvent.click(harness.switch);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("withIcon prop", () => {
  it("renders the check icon (not the x icon) when checked and withIcon", () => {
    const { container } = render(<Switch label="With Icon" checked withIcon />);
    // The check and x icons have distinct vanilla-extract classes; asserting
    // on both sides of the branch proves the checked state renders the
    // correct icon rather than just "some" SVG.
    /* eslint-disable testing-library/no-container, testing-library/no-node-access */
    expect(
      container.querySelector(`.${switchConstruction.checkIcon}`)
    ).toBeInTheDocument();
    expect(
      container.querySelector(`.${switchConstruction.xIcon}`)
    ).not.toBeInTheDocument();
    /* eslint-enable testing-library/no-container, testing-library/no-node-access */
  });

  it("renders the x icon (not the check icon) when unchecked and withIcon", () => {
    const { container } = render(
      <Switch label="With Icon" checked={false} withIcon />
    );
    /* eslint-disable testing-library/no-container, testing-library/no-node-access */
    expect(
      container.querySelector(`.${switchConstruction.xIcon}`)
    ).toBeInTheDocument();
    expect(
      container.querySelector(`.${switchConstruction.checkIcon}`)
    ).not.toBeInTheDocument();
    /* eslint-enable testing-library/no-container, testing-library/no-node-access */
  });

  // Assert on the specific icon class per checked state so a regression
  // that renders the wrong icon at a given size still fails, instead of
  // relying on the generic `querySelector("svg")` check.
  it.each(["sm", "md", "lg"] as const)(
    "renders the checkIcon when checked at size=%s",
    size => {
      const { container } = render(
        <Switch label="Checked" checked size={size} withIcon />
      );
      /* eslint-disable testing-library/no-container, testing-library/no-node-access */
      expect(
        container.querySelector(`.${switchConstruction.checkIcon}`)
      ).toBeInTheDocument();
      expect(
        container.querySelector(`.${switchConstruction.xIcon}`)
      ).not.toBeInTheDocument();
      /* eslint-enable testing-library/no-container, testing-library/no-node-access */
    }
  );

  it.each(["sm", "md", "lg"] as const)(
    "renders the xIcon when unchecked at size=%s",
    size => {
      const { container } = render(
        <Switch label="Unchecked" checked={false} size={size} withIcon />
      );
      /* eslint-disable testing-library/no-container, testing-library/no-node-access */
      expect(
        container.querySelector(`.${switchConstruction.xIcon}`)
      ).toBeInTheDocument();
      expect(
        container.querySelector(`.${switchConstruction.checkIcon}`)
      ).not.toBeInTheDocument();
      /* eslint-enable testing-library/no-container, testing-library/no-node-access */
    }
  );

  it("does not render icon without withIcon", () => {
    const { container } = render(<Switch label="No Icon" checked={false} />);
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });
});

describe("controlled vs uncontrolled", () => {
  it("works in controlled mode", () => {
    const { rerender } = render(<Switch label="Controlled" checked={false} />);
    expect(harness.switch).not.toBeChecked();
    rerender(<Switch label="Controlled" checked={true} />);
    expect(harness.switch).toBeChecked();
  });

  it("works in uncontrolled mode with defaultChecked", async () => {
    render(<Switch label="Uncontrolled" defaultChecked={false} />);
    expect(harness.switch).not.toBeChecked();
    await userEvent.click(harness.switch);
    expect(harness.switch).toBeChecked();
  });
});

describe("required prop", () => {
  it("passes required to the underlying hidden input", () => {
    render(
      <form data-testid="form">
        <Switch label="Required" checked={false} required name="req" />
      </form>
    );
    const form = screen.getByTestId("form");
    // eslint-disable-next-line testing-library/no-node-access
    const input = form.querySelector("input");
    expect(input).toHaveAttribute("required");
  });
});

describe("value prop", () => {
  it("passes value to the underlying input", () => {
    render(
      <form data-testid="form">
        <Switch label="With Value" checked name="feature" value="enabled" />
      </form>
    );
    const form = screen.getByTestId("form");
    expect(new FormData(form).get("feature")).toEqual("enabled");
  });
});

describe("switchConstruction conformance", () => {
  const sizes = ["lg", "md", "sm"] as const;

  /* eslint-disable testing-library/no-container, testing-library/no-node-access */
  it.each(sizes)("matches the rendered root for size=%s", size => {
    const { container } = render(
      <Switch label="Label" checked={false} size={size} />
    );
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      switchConstruction.root({ size })
    );
  });

  it.each(sizes)("matches the rendered root for noLabel at size=%s", size => {
    const { container } = render(
      <Switch aria-label="No label" checked={false} size={size} />
    );
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      switchConstruction.root({ size, noLabel: true })
    );
  });

  it.each(sizes)("matches the rendered track and thumb at size=%s", size => {
    render(<Switch label="Label" checked={false} size={size} />);
    const track = screen.getByRole("switch");
    expect(track).toHaveAttribute("class", switchConstruction.track({ size }));
    // `base/Switch` contributes the leading class, which the flat
    // `switchClasses.track` value cannot carry.
    expect(switchConstruction.track({ size }).split(" ").length).toBe(
      switchOwnClasses.track({ size }).split(" ").length + 1
    );

    const thumb = track.firstElementChild;
    expect(thumb).toHaveAttribute("class", switchConstruction.thumb);
    expect(thumb).toHaveAttribute("data-state", "unchecked");
  });

  it.each(sizes)(
    "matches the composed label row and label at size=%s",
    size => {
      const { container } = render(
        <Switch label="Label" checked={false} size={size} />
      );
      const labelWrapper = container.querySelector("label");
      expect(labelWrapper).toHaveAttribute(
        "class",
        switchConstruction.labelWrapper
      );
      expect(screen.getByText("Label")).toHaveAttribute(
        "class",
        switchConstruction.label({ size })
      );
      expect(
        container.querySelector(`.${switchConstruction.container}`)
      ).toBeInTheDocument();
    }
  );

  it("declares the Stack gap variable the label row reads", () => {
    const { container } = render(<Switch label="Label" checked={false} />);
    const labelWrapper = container.querySelector("label");
    // `vars.gap` is a `var(--name)` reference; the inline style sets `--name`.
    const customProperty = /^var\((--[^)]+)\)$/.exec(
      switchConstruction.vars.gap
    )?.[1];
    expect(customProperty).toBeDefined();
    expect(labelWrapper?.style.getPropertyValue(customProperty!)).not.toBe("");
  });
  /* eslint-enable testing-library/no-container, testing-library/no-node-access */
});

describe("size opt-out", () => {
  /* eslint-disable testing-library/no-container, testing-library/no-node-access */
  it("matches the construction for a labelled switch", () => {
    const { container } = render(
      <Switch label="Label" size={false} checked={false} />
    );
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      switchConstruction.root({ size: false })
    );
  });

  it("matches the construction with no label", () => {
    const { container } = render(
      <Switch aria-label="Label" size={false} checked={false} />
    );
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      switchConstruction.root({ size: false, noLabel: true })
    );
  });

  it("matches the construction for the track", () => {
    render(<Switch label="Label" size={false} checked={false} />);
    expect(screen.getByRole("switch")).toHaveAttribute(
      "class",
      switchConstruction.track({ size: false })
    );
  });

  it("applies a different root class than any sized instance", () => {
    const optedOut = switchConstruction.root({ size: false });
    for (const size of ["sm", "md", "lg"] as const) {
      expect(optedOut).not.toBe(switchConstruction.root({ size }));
    }
  });

  it("drops the label's typography instead of falling back to md", () => {
    render(<Switch label="Label" size={false} checked={false} />);
    const label = screen.getByText("Label");
    expect(label).toHaveAttribute(
      "class",
      switchConstruction.label({ size: false })
    );
    // The `md` ramp must not survive the opt-out — that would be a silent
    // half-opt-out that looks nearly right at one size and wrong at the rest.
    expect(label).not.toHaveClass(switchConstruction.label({ size: "md" }), {
      exact: true,
    });
  });

  it("still renders an icon, since the glyph is artwork not geometry", () => {
    const { container } = render(
      <Switch label="Label" size={false} withIcon checked={true} />
    );
    expect(
      container.querySelector(`.${switchConstruction.checkIcon}`)
    ).toBeInTheDocument();
  });

  it("keeps the track's structural styling so it does not collapse", () => {
    // `width: 100%` lives in the recipe base, not the size variants, so an
    // opted-out track is unsized rather than zero-width.
    expect(switchConstruction.track({ size: false })).toContain(
      switchOwnClasses.track({ size: false })
    );
  });

  it("renders identically to before when size is omitted", () => {
    const { container: omitted } = render(
      <Switch label="Label" checked={false} />
    );
    const { container: explicit } = render(
      <Switch label="Label" size="md" checked={false} />
    );
    expect(omitted.firstElementChild?.className).toBe(
      explicit.firstElementChild?.className
    );
  });
  /* eslint-enable testing-library/no-container, testing-library/no-node-access */
});
