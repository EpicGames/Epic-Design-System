import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";

export const stackClasses = recipe({
  base: {
    display: "flex",
    selectors: {
      "&[hidden]": {
        display: "none",
      },
    },
  },
  variants: {
    direction: {
      column: { flexDirection: "column" },
      row: { flexDirection: "row" },
      "column-reverse": { flexDirection: "column-reverse" },
      "row-reverse": { flexDirection: "row-reverse" },
    },
    noWrap: {
      false: { flexWrap: "wrap" },
      true: { flexWrap: "nowrap" },
    },
    align: {
      // The flexbox-era keywords, matching `justify` below: older embedded
      // Chromium builds (notably the Epic Games Launcher's) do not recognise the
      // CSS Box Alignment `start` / `end` keywords and discard the whole
      // declaration at parse time, silently dropping cross-axis alignment. On a
      // flex container, which a Stack always is, `flex-start` / `flex-end`
      // resolve identically on modern engines.
      start: { alignItems: "flex-start" },
      center: { alignItems: "center" },
      end: { alignItems: "flex-end" },
      baseline: { alignItems: "baseline" },
      stretch: { alignItems: "stretch" },
    },
    justify: {
      start: { justifyContent: "flex-start" },
      center: { justifyContent: "center" },
      end: { justifyContent: "flex-end" },
      baseline: { justifyContent: "baseline" },
      "space-between": { justifyContent: "space-between" },
      "space-around": { justifyContent: "space-around" },
      "space-evenly": { justifyContent: "space-evenly" },
      stretch: { justifyContent: "stretch" },
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof stackClasses>>;
