import { screen } from "@testing-library/react";

/**
 * Chip queries shared by the specs of every component built on this field —
 * `Select`, `ComboBox`, `ComboboxAsync`, `next/Select`. They encode `Chip`'s DOM
 * shape, so it needs updating in one place.
 */

/** Accessible name is `${label}, ${removeLabel}`; pass a non-default label. */
export const chipRemoveControl = (label: string, removeLabel = "remove") =>
  screen.getByRole("button", { name: `${label}, ${removeLabel}` });

/** The `Chip` root — what the pointer hits when pressing the chip's body. */
export const chipBody = (label: string, removeLabel = "remove") =>
  // eslint-disable-next-line testing-library/no-node-access
  chipRemoveControl(label, removeLabel).parentElement!;
