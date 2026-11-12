import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CalendarIcon from "@epicgames/eds-react/icons/CalendarIcon";
import SegmentedControl from "@epicgames/eds-react/SegmentedControl";
import { Segment } from "./Segment";

describe("Segment branch coverage", () => {
  it("logs error when layout is icon-and-label but icon is missing", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      <SegmentedControl value="a" layout="icon-and-label" aria-label="test">
        <Segment value="a" label="No Icon" />
      </SegmentedControl>
    );
    expect(consoleSpy).toHaveBeenCalled();
    const errorMsg = consoleSpy.mock.calls.flat().join(" ");
    expect(errorMsg).toContain("icon");
    consoleSpy.mockRestore();
  });

  it("logs error when layout is icon-only but icon is missing", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      <SegmentedControl value="a" layout="icon-only" aria-label="test">
        <Segment value="a" label="No Icon" aria-label="No Icon" />
      </SegmentedControl>
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "Segment:",
      expect.arrayContaining([
        expect.stringContaining("Please provide icon when using this layout"),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("renders icon for icon-and-label layout", () => {
    render(
      <SegmentedControl value="a" layout="icon-and-label" aria-label="test">
        <Segment value="a" label="With Icon" icon={<CalendarIcon />} />
      </SegmentedControl>
    );
    expect(screen.getByText("With Icon")).toBeInTheDocument();
  });

  it("renders with sm size", () => {
    render(
      <SegmentedControl value="a" size="sm" aria-label="test">
        <Segment value="a" label="Small" icon={<CalendarIcon />} />
      </SegmentedControl>
    );
    expect(screen.getByText("Small")).toBeInTheDocument();
  });

  it("wraps in tooltip for icon-only layout", () => {
    render(
      <SegmentedControl value="a" layout="icon-only" aria-label="test">
        <Segment
          value="a"
          label="Tooltip Label"
          icon={<CalendarIcon />}
          aria-label="Option A"
        />
      </SegmentedControl>
    );
    expect(screen.getByLabelText("Option A")).toBeInTheDocument();
  });

  it("opens the tooltip on hover with the provided label when tooltipProps are set", async () => {
    const user = userEvent.setup();
    render(
      <SegmentedControl value="a" layout="icon-only" aria-label="test">
        <Segment
          value="a"
          label="Tooltip Label"
          icon={<CalendarIcon />}
          tooltipProps={{ placement: "bottom" }}
          aria-label="Option A"
        />
      </SegmentedControl>
    );
    // Hover the trigger and assert the tooltip's label renders — this
    // exercises the tooltipProps path rather than the prior duplicate
    // assertion that only checked the aria-label still existed.
    await user.hover(screen.getByLabelText("Option A"));
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Tooltip Label"
    );
  });

  it("disables tooltip when _groupDisabled is true", () => {
    render(
      <SegmentedControl value="a" layout="icon-only" disabled aria-label="test">
        <Segment
          value="a"
          label="Disabled"
          icon={<CalendarIcon />}
          aria-label="Option A"
        />
      </SegmentedControl>
    );
    expect(screen.getByLabelText("Option A")).toBeDisabled();
  });
});
