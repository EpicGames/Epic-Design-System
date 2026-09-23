import type { RecipeVariants } from "@vanilla-extract/recipes";
import { recipe } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";

export const dividerClasses = recipe({
  base: {},
  variants: {
    vertical: {
      false: {
        alignSelf: "stretch",
        height: themeVars.size.borderWidth[1],
      },
      true: {
        // In a flex/grid row the divider is blockified, so `width` applies
        // directly and the `:before` spacer is only needed for inline flow.
        // The spacer still generates a line box though, which used to make the
        // divider ~1em tall and inflate compact rows. `lineHeight: 0`
        // plus the spacer's `verticalAlign` below collapse that line box to
        // zero, so the divider adds no height of its own to the row, and
        // `alignSelf: stretch` then gives it the row's height back.
        alignSelf: "stretch",
        display: "inline",
        lineHeight: 0,
        width: themeVars.size.borderWidth[1],
        selectors: {
          "&:before": {
            content: "",
            display: "inline-block",
            // `lineHeight: 0` collapses the strut to a zero-height box sitting
            // half a font's (ascent - descent) above the baseline; a
            // baseline-aligned spacer sits on the baseline, so the line box
            // spans the gap between them and stays font-derived. Aligning the
            // spacer to the top takes it out of baseline alignment, leaving a
            // truly zero-height line box.
            verticalAlign: "top",
            width: themeVars.size.borderWidth[1],
          },
        },
      },
    },
    variant: {
      lowEmphasis: {
        backgroundColor: themeVars.color.background.fill.subdued.default,
      },
      highEmphasis: {
        backgroundColor: themeVars.color.background.fill.subtle.default,
      },
    },
  },
});

export type Variant = NonNullable<
  RecipeVariants<typeof dividerClasses>
>["variant"];
