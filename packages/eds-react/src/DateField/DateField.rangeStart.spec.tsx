import React, { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { parseDate } from "@internationalized/date";
import DateField from "@epicgames/eds-react/DateField";
import { type DateFieldProps } from "./DateField";

// Unlike DateField.spec.tsx, this file renders the real RangeCalendar: the
// range-start callback observes the calendar's own selection state.

type RangeValue = { start: string; end: string };

const baseProps = {
  label: "Dates",
  calendarButtonLabel: "Calendar",
  previousMonthLabel: "Previous month",
  nextMonthLabel: "Next month",
  timeZone: "UTC",
  rangeSelector: true as const,
};

// A completed value in March 2026 makes the calendar open on that month.
const marchValue: RangeValue = { start: "2026-03-02", end: "2026-03-03" };

const openCalendar = async (user: ReturnType<typeof userEvent.setup>) => {
  const button = screen
    .getAllByRole("button")
    .find(b => b.getAttribute("aria-label") === "Calendar");
  await user.click(button!);
  return screen.findByRole("grid");
};

// Calendar cells are named by their full date, e.g. "Tuesday, March 10, 2026".
const day = (grid: HTMLElement, dayOfMonth: number) =>
  within(grid).getByRole("button", {
    name: new RegExp(`March ${dayOfMonth}, 2026`),
  });

describe("onRangeStartChange", () => {
  it("reports the first-picked day and clears it when the range completes", async () => {
    const user = userEvent.setup();
    const onRangeStartChange = jest.fn();
    const onChange = jest.fn();
    render(
      <DateField
        {...baseProps}
        value={marchValue}
        onChange={onChange}
        onRangeStartChange={onRangeStartChange}
      />
    );
    const grid = await openCalendar(user);

    await user.click(day(grid, 10));
    expect(onRangeStartChange).toHaveBeenCalledTimes(1);
    expect(onRangeStartChange).toHaveBeenLastCalledWith("2026-03-10");
    expect(onChange).not.toHaveBeenCalled();

    await user.click(day(grid, 14));
    expect(onChange).toHaveBeenCalledWith({
      start: "2026-03-10",
      end: "2026-03-14",
    });
    expect(onRangeStartChange).toHaveBeenCalledTimes(2);
    expect(onRangeStartChange).toHaveBeenLastCalledWith(null);
  });

  it("clears a pending start when the calendar closes unfinished", async () => {
    const user = userEvent.setup();
    const onRangeStartChange = jest.fn();
    render(
      <DateField
        {...baseProps}
        value={marchValue}
        onRangeStartChange={onRangeStartChange}
      />
    );
    const grid = await openCalendar(user);
    await user.click(day(grid, 10));
    expect(onRangeStartChange).toHaveBeenLastCalledWith("2026-03-10");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("grid")).not.toBeInTheDocument();
    expect(onRangeStartChange).toHaveBeenCalledTimes(2);
    expect(onRangeStartChange).toHaveBeenLastCalledWith(null);

    // Reopening starts a fresh range: the next pick is a new start.
    const reopened = await openCalendar(user);
    await user.click(day(reopened, 20));
    expect(onRangeStartChange).toHaveBeenLastCalledWith("2026-03-20");
  });

  it("is not called when the calendar opens and closes without a pick", async () => {
    const user = userEvent.setup();
    const onRangeStartChange = jest.fn();
    render(
      <DateField
        {...baseProps}
        value={marchValue}
        onRangeStartChange={onRangeStartChange}
      />
    );
    await openCalendar(user);
    await user.keyboard("{Escape}");
    expect(onRangeStartChange).not.toHaveBeenCalled();
  });

  it("leaves range selection unchanged when omitted", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<DateField {...baseProps} value={marchValue} onChange={onChange} />);
    const grid = await openCalendar(user);
    await user.click(day(grid, 10));
    await user.click(day(grid, 14));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      start: "2026-03-10",
      end: "2026-03-14",
    });
  });
});

// Consumer-owned window: at most `windowDays` either side of the first pick,
// intersected with the field's pre-existing limits.
const WindowedRange: React.FC<{
  windowDays: number;
  minValue?: string;
  maxValue?: string;
  onChange?: (value: RangeValue) => void;
  onRangeStartChange?: (rangeStart: string | null) => void;
}> = ({ windowDays, minValue, maxValue, onChange, onRangeStartChange }) => {
  const [value, setValue] = useState<RangeValue | null>(marchValue);
  const [rangeStart, setRangeStart] = useState<string | null>(null);
  let min = minValue ?? null;
  let max = maxValue ?? null;
  if (rangeStart) {
    const start = parseDate(rangeStart);
    const lower = start.subtract({ days: windowDays }).toString();
    const upper = start.add({ days: windowDays }).toString();
    min = min && min > lower ? min : lower;
    max = max && max < upper ? max : upper;
  }
  const props: DateFieldProps<true> = {
    ...baseProps,
    value,
    minValue: min,
    maxValue: max,
    onChange: next => {
      setValue(next);
      onChange?.(next);
    },
    onRangeStartChange: next => {
      setRangeStart(next);
      onRangeStartChange?.(next);
    },
  };
  return <DateField {...props} />;
};

const isUnavailable = (cell: HTMLElement) =>
  cell.getAttribute("aria-disabled") === "true";

describe("onRangeStartChange with consumer-derived bounds", () => {
  it("keeps the pending start while bounds narrow and blocks out-of-window days", async () => {
    const user = userEvent.setup();
    const onRangeStartChange = jest.fn();
    const onChange = jest.fn();
    render(
      <WindowedRange
        windowDays={5}
        onChange={onChange}
        onRangeStartChange={onRangeStartChange}
      />
    );
    const grid = await openCalendar(user);
    expect(isUnavailable(day(grid, 25))).toBe(false);

    await user.click(day(grid, 10));
    // Bound change alone does not re-report the start.
    expect(onRangeStartChange).toHaveBeenCalledTimes(1);
    expect(isUnavailable(day(grid, 25))).toBe(true);
    expect(isUnavailable(day(grid, 15))).toBe(false);

    await user.click(day(grid, 25));
    expect(onChange).not.toHaveBeenCalled();

    await user.click(day(grid, 15));
    expect(onChange).toHaveBeenCalledWith({
      start: "2026-03-10",
      end: "2026-03-15",
    });
    expect(onRangeStartChange).toHaveBeenLastCalledWith(null);
  });

  it("completes a range picked backwards from the first day", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<WindowedRange windowDays={14} onChange={onChange} />);
    const grid = await openCalendar(user);
    await user.click(day(grid, 10));
    await user.click(day(grid, 1));
    expect(onChange).toHaveBeenCalledWith({
      start: "2026-03-01",
      end: "2026-03-10",
    });
  });

  it("intersects the window with pre-existing limits", async () => {
    const user = userEvent.setup();
    render(<WindowedRange windowDays={10} maxValue="2026-03-12" />);
    const grid = await openCalendar(user);
    await user.click(day(grid, 8));
    expect(isUnavailable(day(grid, 13))).toBe(true);
    expect(isUnavailable(day(grid, 12))).toBe(false);
    expect(isUnavailable(day(grid, 1))).toBe(false);
  });

  it("drops the window once the range completes", async () => {
    const user = userEvent.setup();
    render(<WindowedRange windowDays={3} />);
    let grid = await openCalendar(user);
    await user.click(day(grid, 10));
    await user.click(day(grid, 12));
    await user.keyboard("{Escape}");
    grid = await openCalendar(user);
    expect(isUnavailable(day(grid, 25))).toBe(false);
  });
});
