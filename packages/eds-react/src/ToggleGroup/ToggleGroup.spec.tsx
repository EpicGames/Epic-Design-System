import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BulletListIcon from "@epicgames/eds-react/icons/BulletListIcon";
import CalendarIcon from "@epicgames/eds-react/icons/CalendarIcon";
import Toggle from "@epicgames/eds-react/Toggle";
import ToggleGroup from "@epicgames/eds-react/ToggleGroup";
import { commonTests } from "../../../../tests/common-test-utils";

commonTests(
  <ToggleGroup value={["month"]} aria-label="nice group">
    <Toggle icon={<CalendarIcon />} label="Month view" value="month" />
    <Toggle icon={<BulletListIcon />} label="Week view" value="week" />
  </ToggleGroup>
);

describe("container role", () => {
  it("exposes role=group, not Radix's toolbar default", () => {
    render(
      <ToggleGroup value={["month"]} aria-label="nice group">
        <Toggle label="Month view" value="month" />
        <Toggle label="Week view" value="week" />
      </ToggleGroup>
    );
    // Asserted directly on the attribute so a silent upstream role change fails
    // CI. Radix's ToggleGroup emits `role="toolbar"` for `type="multiple"` from
    // 1.1.13; EDS deliberately keeps `group`, because the children are
    // multi-select toggle buttons rather than toolbar controls.
    const group = screen.getByRole("group");
    expect(group).toHaveAttribute("role", "group");
    expect(screen.queryByRole("toolbar")).not.toBeInTheDocument();
    expect(screen.getAllByRole("button")[0]).toHaveAttribute("aria-pressed");
  });

  it("allows the consumer to override the group role", () => {
    render(
      <ToggleGroup value={["month"]} aria-label="nice group" role="toolbar">
        <Toggle label="Month view" value="month" />
      </ToggleGroup>
    );
    expect(screen.getByRole("toolbar")).toBeInTheDocument();
  });
});

it("correct toggles are selected with `value` prop in controlled mode", () => {
  render(
    <ToggleGroup value={["month", "week"]} aria-label="nice group">
      <Toggle label="Month view" value="month" />
      <Toggle label="Week view" value="week" />
      <Toggle label="Day view" value="day" />
    </ToggleGroup>
  );
  expect(screen.getByRole("group")).toBeInTheDocument();
  const toggles = screen.getAllByRole("button");
  expect(toggles[0]).toHaveAttribute("aria-pressed", "true");
  expect(toggles[0]).toHaveAttribute("data-state", "on");
  expect(toggles[1]).toHaveAttribute("aria-pressed", "true");
  expect(toggles[1]).toHaveAttribute("data-state", "on");
  expect(toggles[2]).not.toHaveAttribute("aria-pressed", "true");
  expect(toggles[2]).not.toHaveAttribute("data-state", "on");
});

it("onChange is called when toggle is selected", async () => {
  const onChange = jest.fn();
  render(
    <ToggleGroup
      onChange={onChange}
      value={["month", "week"]}
      aria-label="nice group"
    >
      <Toggle label="Month view" value="month" />
      <Toggle label="Week view" value="week" />
      <Toggle data-testid="day" label="Day view" value="day" />
    </ToggleGroup>
  );
  await userEvent.click(screen.getByTestId("day"));
  expect(onChange).toHaveBeenCalledWith(["month", "week", "day"]);
});

it("onChange is called when toggle is unselected", async () => {
  const onChange = jest.fn();
  render(
    <ToggleGroup
      onChange={onChange}
      value={["month", "week", "day"]}
      aria-label="nice group"
    >
      <Toggle label="Month view" value="month" />
      <Toggle label="Week view" value="week" />
      <Toggle data-testid="day" label="Day view" value="day" />
    </ToggleGroup>
  );
  await userEvent.click(screen.getByTestId("day"));
  expect(onChange).toHaveBeenCalledWith(["month", "week"]);
});

describe("uncontrolled mode", () => {
  it("uses defaultValue as initial state", () => {
    render(
      <ToggleGroup defaultValue={["week"]} aria-label="nice group">
        <Toggle label="Month view" value="month" />
        <Toggle label="Week view" value="week" />
      </ToggleGroup>
    );
    const toggles = screen.getAllByRole("button");
    expect(toggles[0]).toHaveAttribute("data-state", "off");
    expect(toggles[1]).toHaveAttribute("data-state", "on");
  });

  it("toggles on click in uncontrolled mode", async () => {
    render(
      <ToggleGroup defaultValue={[]} aria-label="nice group">
        <Toggle label="Month view" value="month" />
        <Toggle label="Week view" value="week" />
      </ToggleGroup>
    );
    const toggles = screen.getAllByRole("button");
    expect(toggles[0]).toHaveAttribute("data-state", "off");
    await userEvent.click(toggles[0]);
    expect(toggles[0]).toHaveAttribute("data-state", "on");
  });
});

describe("group-level disabled", () => {
  it("disables all children when group is disabled", () => {
    render(
      <ToggleGroup value={[]} aria-label="nice group" disabled>
        <Toggle label="Month view" value="month" />
        <Toggle label="Week view" value="week" />
      </ToggleGroup>
    );
    const toggles = screen.getAllByRole("button");
    expect(toggles[0]).toBeDisabled();
    expect(toggles[1]).toBeDisabled();
  });

  it("individual toggle disabled overrides group", () => {
    render(
      <ToggleGroup value={[]} aria-label="nice group">
        <Toggle label="Month view" value="month" disabled />
        <Toggle label="Week view" value="week" />
      </ToggleGroup>
    );
    const toggles = screen.getAllByRole("button");
    expect(toggles[0]).toBeDisabled();
    expect(toggles[1]).toBeEnabled();
  });
});

describe("removable", () => {
  it("calls onRemove with value when remove is triggered", async () => {
    const onRemove = jest.fn();
    const { container: _container } = render(
      <ToggleGroup
        value={["month", "week"]}
        aria-label="nice group"
        removable
        onRemove={onRemove}
        removeLabel="Remove"
      >
        <Toggle label="Month view" value="month" />
        <Toggle label="Week view" value="week" />
      </ToggleGroup>
    );
    // Focus first toggle and press Backspace to trigger removal
    const toggles = screen.getAllByRole("button");
    toggles[0].focus();
    await userEvent.keyboard("{Backspace}");
    expect(onRemove).toHaveBeenCalledWith("month", expect.any(Object));
  });

  it("filters value on remove of selected item", async () => {
    const onChange = jest.fn();
    render(
      <ToggleGroup
        value={["month", "week"]}
        onChange={onChange}
        aria-label="nice group"
        removable
        onRemove={jest.fn()}
        removeLabel="Remove"
      >
        <Toggle label="Month view" value="month" />
        <Toggle label="Week view" value="week" />
      </ToggleGroup>
    );
    const toggles = screen.getAllByRole("button");
    toggles[0].focus();
    await userEvent.keyboard("{Backspace}");
    expect(onChange).toHaveBeenCalledWith(["week"]);
  });

  it("child onRemove is also called", async () => {
    const childOnRemove = jest.fn();
    const groupOnRemove = jest.fn();
    render(
      <ToggleGroup
        value={[]}
        aria-label="nice group"
        removable
        onRemove={groupOnRemove}
        removeLabel="Remove"
      >
        <Toggle label="Month view" value="month" onRemove={childOnRemove} />
        <Toggle label="Week view" value="week" />
      </ToggleGroup>
    );
    const toggles = screen.getAllByRole("button");
    toggles[0].focus();
    await userEvent.keyboard("{Backspace}");
    expect(childOnRemove).toHaveBeenCalled();
    expect(groupOnRemove).toHaveBeenCalled();
  });
});

describe("size/shape/layout passthrough", () => {
  it("passes size to children", () => {
    const { getByRole: getLg, unmount } = render(
      <ToggleGroup value={[]} aria-label="nice group" size="lg">
        <Toggle label="Month view" value="month" />
      </ToggleGroup>
    );
    const lgClassName = getLg("button").className;
    unmount();

    const { getByRole: getDefault } = render(
      <ToggleGroup value={[]} aria-label="nice group">
        <Toggle label="Month view" value="month" />
      </ToggleGroup>
    );
    // Group size prop reaches the Toggle and changes its recipe className.
    expect(lgClassName).not.toBe(getDefault("button").className);
  });

  it("passes shape to children", () => {
    const { getByRole: getSquare, unmount } = render(
      <ToggleGroup value={[]} aria-label="nice group" shape="square">
        <Toggle label="Month view" value="month" />
      </ToggleGroup>
    );
    const squareClassName = getSquare("button").className;
    unmount();

    const { getByRole: getDefault } = render(
      <ToggleGroup value={[]} aria-label="nice group">
        <Toggle label="Month view" value="month" />
      </ToggleGroup>
    );
    // Group shape prop reaches the Toggle and changes its recipe className.
    expect(squareClassName).not.toBe(getDefault("button").className);
  });

  it("passes layout to children", () => {
    // In "label-only" layout the icon must NOT render even when `icon` is set.
    const { container } = render(
      <ToggleGroup value={[]} aria-label="nice group" layout="label-only">
        <Toggle label="Month view" value="month" icon={<CalendarIcon />} />
      </ToggleGroup>
    );
    expect(screen.getByText("Month view")).toBeInTheDocument();
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });

  it("child size overrides group size", () => {
    const { getByRole: getOverride, unmount } = render(
      <ToggleGroup value={[]} aria-label="nice group" size="lg">
        <Toggle label="Month view" value="month" size="sm" />
      </ToggleGroup>
    );
    const overrideClassName = getOverride("button").className;
    unmount();

    // Standalone Toggle at size="sm" should share the same className as the
    // child whose local size prop overrides the group's size="lg".
    const { getByRole: getSm, unmount: unmountSm } = render(
      <Toggle label="Month view" value="month" size="sm" />
    );
    const smClassName = getSm("button").className;
    unmountSm();

    const { getByRole: getLg } = render(
      <Toggle label="Month view" value="month" size="lg" />
    );
    expect(overrideClassName).toBe(smClassName);
    expect(overrideClassName).not.toBe(getLg("button").className);
  });
});

describe("accessibility warnings", () => {
  it("logs error when no aria-label or aria-labelledby", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      // @ts-expect-error Testing missing required prop
      <ToggleGroup value={[]}>
        <Toggle label="Month view" value="month" />
      </ToggleGroup>
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "ToggleGroup:",
      expect.arrayContaining([
        expect.stringContaining(
          "Please provide `aria-label` or `aria-labelledby`"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("does not log error when aria-labelledby is provided", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      <>
        <span id="group-label">Options</span>
        <ToggleGroup value={[]} aria-labelledby="group-label">
          <Toggle label="Month view" value="month" />
        </ToggleGroup>
      </>
    );
    // Assert directly that the specific accessibility error was never
    // emitted from the ToggleGroup DevConsole namespace.
    expect(consoleSpy).not.toHaveBeenCalledWith(
      "ToggleGroup:",
      expect.arrayContaining([
        expect.stringContaining(
          "Please provide `aria-label` or `aria-labelledby`"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });
});

describe("runtime validation", () => {
  it("logs error for non-Toggle children", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      // @ts-expect-error Testing invalid children
      <ToggleGroup value={[]} aria-label="nice group">
        <button type="button">Not a toggle</button>
      </ToggleGroup>
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "ToggleGroup:",
      expect.arrayContaining([
        expect.stringContaining("ToggleGroup only accepts Toggle as children"),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("includes displayName in error message for named components", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    const NamedComponent = () => <div>Named</div>;
    NamedComponent.displayName = "NamedComp";
    render(
      // @ts-expect-error Testing invalid children
      <ToggleGroup value={[]} aria-label="nice group">
        <NamedComponent />
      </ToggleGroup>
    );
    const errorCalls = consoleSpy.mock.calls.flat().join(" ");
    expect(errorCalls).toContain("NamedComp");
    consoleSpy.mockRestore();
  });
});

describe("gap prop", () => {
  it("passes custom gap to the Stack via the --stack-gap CSS variable", () => {
    // The Stack applies `gap` as an inline CSS custom property. Render both
    // the custom-gap and default cases and assert their inline styles differ.
    const { container: custom, unmount } = render(
      <ToggleGroup value={[]} aria-label="nice group" gap={16}>
        <Toggle label="Month view" value="month" />
      </ToggleGroup>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const customStyle = (custom.firstChild as HTMLElement).getAttribute(
      "style"
    );
    unmount();

    const { container: defaults } = render(
      <ToggleGroup value={[]} aria-label="nice group">
        <Toggle label="Month view" value="month" />
      </ToggleGroup>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const defaultStyle = (defaults.firstChild as HTMLElement).getAttribute(
      "style"
    );
    expect(customStyle).not.toBe(defaultStyle);
    expect(customStyle ?? "").toMatch(/16/);
  });
});

describe("child-level overrides", () => {
  it("child removable=false wins over group-level removable", async () => {
    const onRemove = jest.fn();
    render(
      <ToggleGroup
        value={[]}
        aria-label="nice group"
        removable
        onRemove={onRemove}
        removeLabel="Remove"
      >
        <Toggle label="Month view" value="month" removable={false} />
        <Toggle label="Week view" value="week" />
      </ToggleGroup>
    );
    // The removable XButton is rendered inside each toggle button. The
    // non-removable "Month view" child must not contain one, while the
    // default "Week view" child (inheriting group removable=true) must.
    const monthBtn = screen.getByRole("button", { name: /Month view/ });
    const weekBtn = screen.getByRole("button", { name: /Week view/ });
    /* eslint-disable testing-library/no-node-access */
    expect(monthBtn.querySelector("[aria-hidden='true']")).toBeNull();
    expect(weekBtn.querySelector("[aria-hidden='true']")).not.toBeNull();
    /* eslint-enable testing-library/no-node-access */

    // Backspace-to-remove should not fire onRemove for the non-removable
    // child, but should for the removable sibling.
    monthBtn.focus();
    await userEvent.keyboard("{Backspace}");
    expect(onRemove).not.toHaveBeenCalled();
    weekBtn.focus();
    await userEvent.keyboard("{Backspace}");
    // ToggleGroup's onRemove fires with (value, event); we only care the
    // first arg matches the removable sibling's value.
    expect(onRemove).toHaveBeenCalledWith("week", expect.anything());
  });

  it("child layout overrides group layout", () => {
    render(
      <ToggleGroup value={[]} aria-label="nice group" layout="icon-only">
        <Toggle
          label="Month"
          value="month"
          layout="label-only"
          icon={<CalendarIcon />}
        />
        <Toggle label="Week" value="week" icon={<BulletListIcon />} />
      </ToggleGroup>
    );
    // Month should show text because it has layout="label-only" override
    expect(screen.getByText("Month")).toBeInTheDocument();
  });

  it("child shape overrides group shape", () => {
    // The child's local shape prop must win over the group's shape. Use
    // valid recipe values (`round` / `rectangular`) so the ve recipe
    // actually emits distinct classes for each shape.
    const { getByRole: getOverride, unmount } = render(
      <ToggleGroup value={[]} aria-label="nice group" shape="rectangular">
        <Toggle label="Month view" value="month" shape="round" />
      </ToggleGroup>
    );
    const overrideClassName = getOverride("button").className;
    unmount();

    const { getByRole: getRect, unmount: unmountRect } = render(
      <Toggle label="Month view" value="month" shape="rectangular" />
    );
    const rectClassName = getRect("button").className;
    unmountRect();

    // If the group's `rectangular` leaked to the child, the override's
    // className would match the rectangular standalone. It must not.
    expect(overrideClassName).not.toBe(rectClassName);
  });
});

describe("removable with unselected item", () => {
  it("removing an unselected item does not call onChange", async () => {
    const onChange = jest.fn();
    const onRemove = jest.fn();
    render(
      <ToggleGroup
        value={["week"]}
        onChange={onChange}
        aria-label="nice group"
        removable
        onRemove={onRemove}
        removeLabel="Remove"
      >
        <Toggle label="Month view" value="month" />
        <Toggle label="Week view" value="week" />
      </ToggleGroup>
    );
    // Focus month (not in value) and remove it
    const toggles = screen.getAllByRole("button");
    toggles[0].focus();
    await userEvent.keyboard("{Backspace}");
    expect(onRemove).toHaveBeenCalledWith("month", expect.any(Object));
    // onChange should NOT be called because "month" wasn't in value
    expect(onChange).not.toHaveBeenCalled();
  });
});
