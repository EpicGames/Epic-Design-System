import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  resolveTabStop,
  useRovingFocus,
  type RovingFocusOrientation,
} from "./useRovingFocus";

type Item = { key: string; disabled?: boolean };

function Group({
  items,
  selectedKey,
  orientation,
  dir = "ltr",
  loop,
}: {
  items: Item[];
  selectedKey?: string;
  orientation?: RovingFocusOrientation;
  dir?: "ltr" | "rtl";
  loop?: boolean;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { getItemProps } = useRovingFocus({
    containerRef,
    items,
    selectedKey,
    orientation,
    dir,
    loop,
  });
  return (
    <>
      <button type="button">Before</button>
      <div ref={containerRef} data-testid="group">
        {items.map(item => (
          <button
            type="button"
            key={item.key}
            disabled={item.disabled}
            {...getItemProps<HTMLButtonElement>(item.key)}
          >
            {item.key}
          </button>
        ))}
      </div>
      <button type="button">After</button>
    </>
  );
}

const button = (name: string) => screen.getByRole("button", { name });
const abc: Item[] = [{ key: "a" }, { key: "b" }, { key: "c" }];

describe("resolveTabStop", () => {
  it("prefers the focused, then the selected, then the first enabled item", () => {
    expect(resolveTabStop(abc, "b", "c")).toBe("c");
    expect(resolveTabStop(abc, "b", null)).toBe("b");
    expect(resolveTabStop(abc, undefined, null)).toBe("a");
  });

  it("never picks a disabled item", () => {
    const items = [{ key: "a", disabled: true }, { key: "b" }];
    expect(resolveTabStop(items, "a", "a")).toBe("b");
  });

  it("has no tab stop when every item is disabled", () => {
    expect(
      resolveTabStop([{ key: "a", disabled: true }], "a", null)
    ).toBeUndefined();
  });
});

describe("useRovingFocus", () => {
  it("gives exactly one item the tab stop and none to the container", () => {
    render(<Group items={abc} selectedKey="b" />);
    expect(screen.getByTestId("group")).not.toHaveAttribute("tabindex");
    expect(button("a")).toHaveAttribute("tabindex", "-1");
    expect(button("b")).toHaveAttribute("tabindex", "0");
    expect(button("c")).toHaveAttribute("tabindex", "-1");
  });

  it("enters on the selected item and leaves on the next Tab", async () => {
    render(<Group items={abc} selectedKey="b" />);
    await userEvent.click(button("Before"));
    await userEvent.tab();
    expect(button("b")).toHaveFocus();
    await userEvent.tab();
    expect(button("After")).toHaveFocus();
  });

  it("moves the tab stop with focus and returns it to the selection on leave", async () => {
    render(<Group items={abc} selectedKey="a" />);
    await userEvent.click(button("Before"));
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(button("b")).toHaveFocus();
    expect(button("b")).toHaveAttribute("tabindex", "0");
    expect(button("a")).toHaveAttribute("tabindex", "-1");

    // Shift+Tab from inside leaves the group rather than landing on `a`.
    await userEvent.tab({ shift: true });
    expect(button("Before")).toHaveFocus();
    expect(button("a")).toHaveAttribute("tabindex", "0");

    await userEvent.tab();
    expect(button("a")).toHaveFocus();
  });

  it("wraps around at the ends by default", async () => {
    render(<Group items={abc} selectedKey="c" />);
    button("c").focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(button("a")).toHaveFocus();
  });

  it("stops at the ends when loop is false", async () => {
    render(<Group items={abc} selectedKey="c" loop={false} />);
    button("c").focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(button("c")).toHaveFocus();
  });

  it("reverses Left and Right in RTL", async () => {
    render(<Group items={abc} selectedKey="b" dir="rtl" />);
    button("b").focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(button("a")).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(button("b")).toHaveFocus();
  });

  it("ignores Up and Down when horizontal", async () => {
    render(<Group items={abc} selectedKey="a" orientation="horizontal" />);
    button("a").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(button("a")).toHaveFocus();
  });

  it("treats Up and Down as reading order by default", async () => {
    render(<Group items={abc} selectedKey="a" />);
    button("a").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(button("b")).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    expect(button("a")).toHaveFocus();
  });

  it("jumps with Home, End, PageUp and PageDown", async () => {
    render(<Group items={abc} selectedKey="b" />);
    button("b").focus();
    await userEvent.keyboard("{End}");
    expect(button("c")).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(button("a")).toHaveFocus();
    await userEvent.keyboard("{PageDown}");
    expect(button("c")).toHaveFocus();
    await userEvent.keyboard("{PageUp}");
    expect(button("a")).toHaveFocus();
  });

  it("skips disabled items", async () => {
    render(
      <Group
        items={[{ key: "a" }, { key: "b", disabled: true }, { key: "c" }]}
        selectedKey="a"
      />
    );
    button("a").focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(button("c")).toHaveFocus();
  });

  it("ignores arrows with a modifier key held", async () => {
    render(<Group items={abc} selectedKey="a" />);
    button("a").focus();
    await userEvent.keyboard("{Control>}{ArrowRight}{/Control}");
    expect(button("a")).toHaveFocus();
  });
});
