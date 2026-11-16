import { recipe } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { generateIdentifier, globalStyle } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { textClasses } from "../Text/Text.css";
import * as paragraphClasses from "../Text/variant-styles/paragraph.css";
import { baseStyles } from "../internal/0-baseStyles.css";
import { noInlineLink } from "../internal/specialCases.css";

// Keep these up to date with paragraph text variants, these are needed for icon positioning hack
export const linkFontSizes = {
  lg: themeVars.typography.text.size["lg"],
  md: themeVars.typography.text.size["md"],
  sm: themeVars.typography.text.size["sm"],
};

/**
 * Marks the icon `Link` renders from its own `icon` prop. `Icon.css.ts` keys
 * the inline-icon alignment on it, so an icon nested anywhere else in a link's
 * children (a `Button`'s, a `Tag`'s) renders as it does outside the link.
 */
export const linkIconSlot = generateIdentifier("linkIcon");

export const linkClasses = recipe({
  base: [
    baseStyles,
    {
      display: "inline-block",
      alignItems: "center",
      position: "relative", // For focus highlight and touch target absolute positioning
      maxWidth: "fit-content",
      textDecorationLine: "underline",
      textDecorationColor: "transparent",
      textUnderlineOffset: themeVars.size.dimension[3],
      transitionProperty: "color, text-decoration-color",
      transitionDuration: themeVars.animation.hover.sm,
      transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
      selectors: {
        "&:hover": {
          cursor: "pointer",
          textDecorationColor: "currentColor",
        },
        "&:focus-visible": {
          // We use outline instead of border so we need to adjust the radius based on outline width and offset
          borderRadius: calc.subtract(
            themeVars.size.borderRadius[4],
            calc.divide(themeVars.size.dimension[4], 2),
            calc.divide(themeVars.size.borderWidth[2], 2)
          ),
          outlineColor: themeVars.color.border.focus.default,
          outlineStyle: "solid",
          outlineWidth: themeVars.size.borderWidth.focus,
          outlineOffset: themeVars.size.dimension[4],
          textDecorationLine: "none", // To hide it from inline link
        },
      },
      "@media": {
        // Forced colours replace a transparent underline colour with a system colour, so
        // the line itself has to toggle there.
        "(forced-colors: active)": {
          textDecorationLine: "none",
          selectors: {
            "&:hover:not(:focus-visible)": {
              textDecorationLine: "underline",
            },
          },
        },
      },
    },
  ],
  variants: {
    size: {
      lg: [
        paragraphClasses.paragraphLG,
        {
          selectors: {
            "&&": {
              fontSize: linkFontSizes.lg,
            },
          },
          "@media": {
            "(pointer: coarse)": {
              selectors: {
                "&::after": {
                  content: "''",
                  position: "absolute",
                  inset: `${calc.negate(themeVars.size.dimension[8])} 0`,
                },
              },
            },
          },
        },
      ],
      md: [
        paragraphClasses.paragraphMD,
        {
          selectors: {
            "&&": {
              fontSize: linkFontSizes.md,
            },
          },
          "@media": {
            "(pointer: coarse)": {
              selectors: {
                "&::after": {
                  content: "''",
                  position: "absolute",
                  inset: `${calc.negate(themeVars.size.dimension[12])} 0`,
                },
              },
            },
          },
        },
      ],
      sm: [
        paragraphClasses.paragraphSM,
        {
          selectors: {
            "&&": {
              fontSize: linkFontSizes.sm,
            },
          },
          "@media": {
            "(pointer: coarse)": {
              selectors: {
                "&::after": {
                  content: "''",
                  position: "absolute",
                  inset: `${calc.negate(themeVars.size.dimension[12])} 0`,
                },
              },
            },
          },
        },
      ],
    },
    variant: {
      primary: {
        color: themeVars.color.foreground.accent,
        selectors: {
          "&:hover": {
            color: themeVars.color.foreground.accent,
          },
          "&:active": {
            color: themeVars.color.foreground.onAccent.secondary,
          },
        },
      },
      secondary: {
        color: themeVars.color.foreground.primary,
        selectors: {
          "&:hover": {
            color: themeVars.color.foreground.primary,
          },
          "&:active": {
            color: themeVars.color.foreground.primary,
          },
        },
      },
    },
    visitedLinkColor: {
      true: {
        selectors: {
          "&&:visited": {
            color: themeVars.color.palette.purple[400],
          },
        },
      },
      false: {},
    },
  },
});

// The last entry means "went through the `Text` recipe", not "is prose": the recipe's base is
// only a spacing reset, so any component that adopts it to pick up an EDS type ramp matches
// too. `base/Table/Table.tsx` does exactly that on a literal `<table>` element, purely for the
// `uiMD` ramp, which made every link in an EDS table an inline link. A data-table link is
// standalone usage, so the entry is guarded with `:not(table)`. The entry itself is
// load-bearing and must stay: it is what keeps `Text` renderings whose element is not in the
// prose list (`as="div"`, `as="summary"`, `variant="code-block"`) inline-link contexts.
const inlineLinkSelector = `:where(h1, h2, h3, h4, h5, h6, p, span, ul:not(.${noInlineLink}), ol:not(.${noInlineLink}), dl, code, ${textClasses.classNames.base}:not(table)) ${linkClasses.classNames.base}:not(.${noInlineLink})`;

// Inline link styles
globalStyle(inlineLinkSelector, {
  display: "inline",
  textDecorationLine: "underline",
  textDecorationColor: "currentColor",
  fontFamily: "inherit",
  fontWeight: "inherit",
  lineHeight: "inherit",
  fontSize: "inherit",
  letterSpacing: "inherit",
});

// Safari workaround for inline link focus outline.
globalStyle(`${inlineLinkSelector}:focus-visible`, {
  "@supports": {
    "(-webkit-hyphens: none)": {
      outlineOffset: calc.negate(themeVars.size.borderWidth.focus),
      borderRadius: themeVars.size.borderRadius[4],
    },
  },
});

// Visited state for inline links (default behavior)
globalStyle(
  `${inlineLinkSelector}:not(.${linkClasses.classNames.variants.visitedLinkColor.false}):visited`,
  {
    color: themeVars.color.palette.purple[400],
  }
);

export type Variants = NonNullable<RecipeVariants<typeof linkClasses>>;
