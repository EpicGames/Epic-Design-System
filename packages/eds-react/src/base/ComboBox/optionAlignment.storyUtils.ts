import { expect, userEvent, within } from "storybook/test";

export const alignmentOptions = [
  { value: 1, label: "Short option" },
  {
    value: 2,
    label: "A longer option label that wraps onto several lines in the popup",
  },
  { value: 3, label: "Disabled option", disabled: true },
];

/** Browser geometry is required: jsdom cannot measure inline line boxes. */
export async function checkOptionAlignment(canvasElement: HTMLElement) {
  await userEvent.click(within(canvasElement).getByRole("combobox"));
  const options = await within(canvasElement.ownerDocument.body).findAllByRole(
    "option"
  );
  await canvasElement.ownerDocument.fonts.ready;

  const offsets: number[] = [];

  for (const option of options) {
    const label = within(option).getByText(option.textContent);
    const slot = label.parentElement!;
    const content = slot.parentElement!;
    const labelStyle = getComputedStyle(label);
    const slotStyle = getComputedStyle(slot);

    await expect(slotStyle.fontFamily).toBe(labelStyle.fontFamily);
    await expect(slotStyle.fontSize).toBe(labelStyle.fontSize);
    await expect(slotStyle.lineHeight).toBe(labelStyle.lineHeight);

    const range = canvasElement.ownerDocument.createRange();
    range.selectNodeContents(label);
    const lines = Array.from(range.getClientRects());
    if (option.textContent === alignmentOptions[1].label) {
      await expect(lines.length).toBeGreaterThan(1);
    }
    const firstLine = lines[0];

    // Each adornment is the band the design draws it at, which is taller than
    // the label's line box, so top-aligning the two leaves the adornment's
    // centre below the first line's by half that difference. The bound is the
    // largest such gap across both versions and both density modes; what it
    // still catches is an adornment centred on a wrapped label's whole block,
    // which lands an order of magnitude further down.
    for (const child of content.children) {
      if (child === slot) continue;
      const rect = child.getBoundingClientRect();
      const offset =
        rect.y + rect.height / 2 - (firstLine.y + firstLine.height / 2);
      await expect(Math.abs(offset)).toBeLessThanOrEqual(2);
      offsets.push(offset);
    }
  }

  // The contract that actually matters: wrapping a label must not move its
  // adornment relative to the first line, so every row in one list agrees.
  if (offsets.length > 1) {
    const spread = Math.max(...offsets) - Math.min(...offsets);
    await expect(spread).toBeLessThanOrEqual(0.25);
  }
}
