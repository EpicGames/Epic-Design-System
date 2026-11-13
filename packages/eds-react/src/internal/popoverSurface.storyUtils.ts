import { expect } from "storybook/test";

/** The `maxHeight` the scrollable popover stories set, which `assertScrollablePopover` checks. */
export const scrollableMaxHeight = 240;

/** Browser regression checks; classic-scrollbar paint is also verified in headed browsers. */
export async function assertScrollablePopover(scroller: HTMLElement) {
  const surface = scroller.parentElement!;
  const listStyle = getComputedStyle(scroller);
  const border = getComputedStyle(surface, "::after");
  const before = surface.getBoundingClientRect();

  expect(before.height).toBe(scrollableMaxHeight);
  expect(scroller.getBoundingClientRect().height).toBe(scrollableMaxHeight);
  expect(listStyle.borderTopColor).toBe("rgba(0, 0, 0, 0)");
  expect(parseFloat(border.borderTopWidth)).toBeGreaterThan(0);
  expect(listStyle.clipPath).toMatch(/^inset\(/);
  expect(border.pointerEvents).toBe("none");
  expect(getComputedStyle(surface).backgroundColor).not.toBe(
    "rgba(0, 0, 0, 0)"
  );

  scroller.scrollTop = scroller.scrollHeight;
  expect(scroller.scrollTop).toBeGreaterThan(0);
  expect(scroller.scrollTop + scroller.clientHeight).toBe(
    scroller.scrollHeight
  );
  expect(surface.getBoundingClientRect().height).toBe(before.height);
  scroller.scrollTop = 0;
}
