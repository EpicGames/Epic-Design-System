import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BulletListIcon from "@epicgames/eds-react/icons/BulletListIcon";
import CalendarIcon from "@epicgames/eds-react/icons/CalendarIcon";
import SegmentedControl from "@epicgames/eds-react/SegmentedControl";
import { commonTests } from "../../../../tests/common-test-utils";
import { group as segmentedControlGroup } from "./SegmentedControl.css";
import { item as segmentItem } from "./Segment.css";
import { Segment } from "./Segment";

commonTests(
  <SegmentedControl value="month">
    <Segment icon={<CalendarIcon />} label="Month view" value="month" />
    <Segment icon={<BulletListIcon />} label="Week view" value="week" />
  </SegmentedControl>
);

describe("SegmentedControl supports conditional children", () => {
  it("renders without crashing when children include falsy values", () => {
    const showOptional = false;
    render(
      <SegmentedControl value="a" aria-label="test">
        <Segment value="a" label="Always" />
        {showOptional && <Segment value="b" label="Sometimes" />}
        <Segment value="c" label="Also always" />
      </SegmentedControl>
    );
    expect(screen.getByText("Always")).toBeInTheDocument();
    expect(screen.queryByText("Sometimes")).not.toBeInTheDocument();
    expect(screen.getByText("Also always")).toBeInTheDocument();
  });

  it("renders conditional children when condition is true", () => {
    const showOptional = true;
    render(
      <SegmentedControl value="a" aria-label="test">
        <Segment value="a" label="Always" />
        {showOptional && <Segment value="b" label="Sometimes" />}
        <Segment value="c" label="Also always" />
      </SegmentedControl>
    );
    expect(screen.getByText("Always")).toBeInTheDocument();
    expect(screen.getByText("Sometimes")).toBeInTheDocument();
    expect(screen.getByText("Also always")).toBeInTheDocument();
  });
});

describe("Segmented Control shows tooltip on hover", () => {
  it("for icon-only", async () => {
    render(
      <SegmentedControl value="month" layout="icon-only">
        <Segment
          icon={<CalendarIcon />}
          label="month label for tooltip"
          value="month"
          aria-label="month"
        />
        <Segment icon={<BulletListIcon />} label="Week view" value="week" />
      </SegmentedControl>
    );
    const segment = screen.getByLabelText("month");
    await userEvent.hover(segment);

    expect(await screen.findByRole("tooltip")).toBeInTheDocument();
  }, 10000);
});

describe("controlled mode", () => {
  it("displays the selected segment", () => {
    render(
      <SegmentedControl value="b" aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
        <Segment value="c" label="Option C" />
      </SegmentedControl>
    );
    const radioB = screen.getByRole("radio", { name: "Option B" });
    expect(radioB).toBeChecked();
  });

  it("calls onChange when clicking a segment", async () => {
    const onChange = jest.fn();
    render(
      <SegmentedControl value="a" onChange={onChange} aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    await userEvent.click(screen.getByRole("radio", { name: "Option B" }));
    expect(onChange).toHaveBeenCalledWith("b");
  });

  it("does not call onChange when clicking the already selected segment", async () => {
    const onChange = jest.fn();
    render(
      <SegmentedControl value="a" onChange={onChange} aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    await userEvent.click(screen.getByRole("radio", { name: "Option A" }));
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("uncontrolled mode", () => {
  it("uses defaultValue for initial selection", () => {
    render(
      <SegmentedControl defaultValue="b" aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    const radioB = screen.getByRole("radio", { name: "Option B" });
    expect(radioB).toBeChecked();
  });

  it("changes selection on click in uncontrolled mode", async () => {
    render(
      <SegmentedControl defaultValue="a" aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    await userEvent.click(screen.getByRole("radio", { name: "Option B" }));
    expect(screen.getByRole("radio", { name: "Option B" })).toBeChecked();
  });
});

describe("disabled state", () => {
  it("disables all segments when control is disabled", () => {
    render(
      <SegmentedControl value="a" disabled aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    expect(screen.getByRole("radio", { name: "Option A" })).toBeDisabled();
    expect(screen.getByRole("radio", { name: "Option B" })).toBeDisabled();
  });

  it("disables individual segment", () => {
    render(
      <SegmentedControl value="a" aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" disabled />
      </SegmentedControl>
    );
    expect(screen.getByRole("radio", { name: "Option A" })).toBeEnabled();
    expect(screen.getByRole("radio", { name: "Option B" })).toBeDisabled();
  });
});

describe("size variants", () => {
  // Assert the exact group recipe variant class is applied so the test
  // fails when the size prop stops flowing through to the group.
  it.each(["sm", "md"] as const)(
    "applies the %s size variant class to the group",
    size => {
      render(
        <SegmentedControl value="a" size={size} aria-label="test">
          <Segment value="a" label="Option A" />
          <Segment value="b" label="Option B" />
        </SegmentedControl>
      );
      expect(screen.getByRole("group")).toHaveClass(
        segmentedControlGroup.classNames.variants.size[size]
      );
    }
  );
});

describe("layout variants", () => {
  it("renders icon-and-label layout", () => {
    render(
      <SegmentedControl value="a" layout="icon-and-label" aria-label="test">
        <Segment value="a" label="Option A" icon={<CalendarIcon />} />
        <Segment value="b" label="Option B" icon={<BulletListIcon />} />
      </SegmentedControl>
    );
    expect(screen.getByText("Option A")).toBeInTheDocument();
    expect(screen.getByText("Option B")).toBeInTheDocument();
  });

  it("renders label-only layout (default)", () => {
    render(
      <SegmentedControl value="a" aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    expect(screen.getByText("Option A")).toBeInTheDocument();
  });
});

describe("aria attributes", () => {
  it("keeps the container role EDS publishes", () => {
    render(
      <SegmentedControl value="a" aria-label="View options">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    // Asserted directly on the attribute, not just via getByRole, so a silent
    // upstream role change fails CI instead of reaching consumers. Radix's
    // ToggleGroup emitted `group` up to 1.1.11 and `radiogroup` from 1.1.13;
    // EDS declares `group` so the bump cannot move it.
    expect(screen.getByRole("group")).toHaveAttribute("role", "group");
    expect(screen.getAllByRole("radio")).toHaveLength(2);
  });

  it("allows the consumer to override the group role", () => {
    render(
      <SegmentedControl value="a" aria-label="View options" role="radiogroup">
        <Segment value="a" label="Option A" />
      </SegmentedControl>
    );
    expect(screen.getByRole("radiogroup")).toBeInTheDocument();
  });

  it("passes aria-label to the group", () => {
    render(
      <SegmentedControl value="a" aria-label="View options">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    expect(
      screen.getByRole("group", { name: "View options" })
    ).toBeInTheDocument();
  });

  it("passes aria-labelledby to the group", () => {
    render(
      <>
        <span id="my-label">External Label</span>
        <SegmentedControl value="a" aria-labelledby="my-label">
          <Segment value="a" label="Option A" />
          <Segment value="b" label="Option B" />
        </SegmentedControl>
      </>
    );
    expect(screen.getByRole("group")).toHaveAttribute(
      "aria-labelledby",
      "my-label"
    );
  });

  it("logs error when neither aria-label nor aria-labelledby is provided", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      // @ts-expect-error Testing missing required prop
      <SegmentedControl value="a">
        <Segment value="a" label="Option A" />
      </SegmentedControl>
    );
    // DevConsole.error forwards args as an array — flatten before matching.
    const errorText = consoleSpy.mock.calls.flat(2).join(" ");
    expect(errorText).toContain(
      "Please provide `aria-label` or `aria-labelledby`"
    );
    consoleSpy.mockRestore();
  });
});

describe("runtime validation", () => {
  it("logs error for non-Segment children", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      // @ts-expect-error Testing invalid children
      <SegmentedControl value="a" aria-label="test">
        <button type="button">Not a segment</button>
      </SegmentedControl>
    );
    const errorText = consoleSpy.mock.calls.flat(2).join(" ");
    expect(errorText).toContain(
      "SegmentedControl only accepts Segment as children"
    );
    consoleSpy.mockRestore();
  });

  it("renders non-Segment children in the map (passes through)", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      // @ts-expect-error Testing non-Segment children
      <SegmentedControl value="a" aria-label="test">
        <div data-testid="non-segment">Not a Segment</div>
        <Segment value="a" label="Option A" />
      </SegmentedControl>
    );
    // The non-Segment child passes through unchanged in the map
    expect(screen.getByTestId("non-segment")).toBeInTheDocument();
    consoleSpy.mockRestore();
  });

  it("handles child with displayName", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    const CustomComponent = () => <div>Custom</div>;
    CustomComponent.displayName = "CustomComp";
    render(
      // @ts-expect-error Testing invalid children
      <SegmentedControl value="a" aria-label="test">
        <CustomComponent />
      </SegmentedControl>
    );
    const errorCalls = consoleSpy.mock.calls.flat().join(" ");
    expect(errorCalls).toContain("CustomComp");
    consoleSpy.mockRestore();
  });
});

describe("layout-driven width", () => {
  it("stretches the group to the container width by default but fits content for icon-only", () => {
    // Default layout leaves the group with its `width: 100%` base styling,
    // while layout="icon-only" adds `width: fit-content` through the group
    // recipe. Compare the group className between default and icon-only
    // to prove the layout prop changes width behaviour.
    const { unmount } = render(
      <SegmentedControl value="a" aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
        <Segment value="c" label="Option C" />
      </SegmentedControl>
    );
    const defaultClass = screen.getByRole("group").className;
    unmount();

    render(
      <SegmentedControl value="a" aria-label="test" layout="icon-only">
        <Segment
          value="a"
          label="Option A"
          icon={<CalendarIcon />}
          aria-label="a"
        />
        <Segment
          value="b"
          label="Option B"
          icon={<BulletListIcon />}
          aria-label="b"
        />
      </SegmentedControl>
    );
    expect(screen.getByRole("group")).not.toHaveClass(defaultClass, {
      exact: true,
    });
  });
});

describe("fullWidth", () => {
  it("applies the fullWidth=true group variant by default", () => {
    render(
      <SegmentedControl value="a" aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    expect(screen.getByRole("group")).toHaveClass(
      segmentedControlGroup.classNames.variants.fullWidth.true
    );
  });

  it("applies the fullWidth=false group variant when set", () => {
    render(
      <SegmentedControl value="a" aria-label="test" fullWidth={false}>
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    const group = screen.getByRole("group");
    expect(group).toHaveClass(
      segmentedControlGroup.classNames.variants.fullWidth.false
    );
    expect(group).not.toHaveClass(
      segmentedControlGroup.classNames.variants.fullWidth.true
    );
  });

  it("changes the group className between fullWidth true and false", () => {
    const { unmount } = render(
      <SegmentedControl value="a" aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    const fullWidthClass = screen.getByRole("group").className;
    unmount();

    render(
      <SegmentedControl value="a" aria-label="test" fullWidth={false}>
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    expect(screen.getByRole("group")).not.toHaveClass(fullWidthClass, {
      exact: true,
    });
  });

  it("does not change icon-only segment width between fullWidth values", () => {
    const { unmount } = render(
      <SegmentedControl
        value="a"
        aria-label="test"
        layout="icon-only"
        fullWidth
      >
        <Segment
          value="a"
          label="Option A"
          icon={<CalendarIcon />}
          aria-label="a"
        />
        <Segment
          value="b"
          label="Option B"
          icon={<BulletListIcon />}
          aria-label="b"
        />
      </SegmentedControl>
    );
    const trueSegmentClass = screen.getByLabelText("a").className;
    unmount();

    render(
      <SegmentedControl
        value="a"
        aria-label="test"
        layout="icon-only"
        fullWidth={false}
      >
        <Segment
          value="a"
          label="Option A"
          icon={<CalendarIcon />}
          aria-label="a"
        />
        <Segment
          value="b"
          label="Option B"
          icon={<BulletListIcon />}
          aria-label="b"
        />
      </SegmentedControl>
    );
    const falseSegmentClass = screen.getByLabelText("a").className;

    // icon-only carries no fullWidth-driven flex compound, so the only class
    // that differs between the two renders is the inert `fullWidth` marker.
    const fullWidthMarkers = [
      segmentItem.classNames.variants.fullWidth.true,
      segmentItem.classNames.variants.fullWidth.false,
    ];
    const stripMarkers = (cls: string) =>
      cls
        .split(/\s+/)
        .filter(c => !fullWidthMarkers.includes(c))
        .sort()
        .join(" ");
    expect(stripMarkers(falseSegmentClass)).toBe(
      stripMarkers(trueSegmentClass)
    );
  });
});

describe("icon-only layout", () => {
  it("renders icon-only with tooltip", () => {
    render(
      <SegmentedControl value="month" layout="icon-only" aria-label="test">
        <Segment
          icon={<CalendarIcon />}
          label="Month view"
          value="month"
          aria-label="month"
        />
      </SegmentedControl>
    );
    expect(screen.getByLabelText("month")).toBeInTheDocument();
  });
});

describe("uncontrolled onChange callback", () => {
  it("calls onChange when switching segments in uncontrolled mode", async () => {
    const onChange = jest.fn();
    render(
      <SegmentedControl defaultValue="a" onChange={onChange} aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    await userEvent.click(screen.getByRole("radio", { name: "Option B" }));
    expect(onChange).toHaveBeenCalledWith("b");
  });
});

describe("children with falsy ref", () => {
  it("handles segment without ref gracefully", () => {
    render(
      <SegmentedControl value="a" aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    expect(screen.getByRole("radio", { name: "Option A" })).toBeInTheDocument();
  });
});

describe("ref merging for selected segment", () => {
  it("applies mergeRefs to the selected segment", () => {
    const segmentRef = React.createRef<HTMLButtonElement>();
    render(
      <SegmentedControl value="a" aria-label="test">
        <Segment value="a" label="Option A" ref={segmentRef} />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    // The selected segment should have its ref set
    expect(segmentRef.current).toBeInstanceOf(HTMLElement);
  });

  it("preserves original ref for non-selected segments", () => {
    const segmentRef = React.createRef<HTMLButtonElement>();
    render(
      <SegmentedControl value="a" aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" ref={segmentRef} />
      </SegmentedControl>
    );
    // Non-selected segment should still have its ref set
    expect(segmentRef.current).toBeInstanceOf(HTMLElement);
  });
});

describe("runtime validation displayName resolution", () => {
  it("handles component with render.name", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    const FnComponent = React.forwardRef(function NamedRender(
      _props: Record<string, unknown>,
      _ref: React.Ref<HTMLDivElement>
    ) {
      return <div />;
    });
    render(
      // @ts-expect-error Testing invalid children
      <SegmentedControl value="a" aria-label="test">
        <FnComponent />
      </SegmentedControl>
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "SegmentedControl:",
      expect.arrayContaining([
        expect.stringContaining(
          "SegmentedControl only accepts Segment as children"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });
});

describe("onValueChange guard", () => {
  it("does not call onChange when value is empty (deselect attempt)", async () => {
    const onChange = jest.fn();
    render(
      <SegmentedControl value="a" onChange={onChange} aria-label="test">
        <Segment value="a" label="Option A" />
        <Segment value="b" label="Option B" />
      </SegmentedControl>
    );
    // Click the already-selected segment to trigger onValueChange with empty value
    await userEvent.click(screen.getByRole("radio", { name: "Option A" }));
    expect(onChange).not.toHaveBeenCalled();
  });
});
