import { globalStyle, style } from "@vanilla-extract/css";
import { type RecipeVariants, recipe } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../../theme";
import { uiMDMedium, uiSMMedium } from "../../Text/variant-styles/ui.css";

// Size prop → token tier mapping:
// xl → 5xl, lg → 4xl, md → 3xl, sm → xl

export const baseButtonClasses = recipe({
  base: {
    boxSizing: "border-box",
    cursor: "pointer",
    textAlign: "center",
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    outline: "none",
    textDecoration: "none",
    paddingBlock: 0,
    selectors: {
      // Focus ring — always in DOM, shown on :focus-visible
      "&::before": {
        content: "",
        position: "absolute",
        visibility: "hidden",
        inset: calc.negate(themeVars.size.dimension[4]),
        borderStyle: "solid",
        borderColor: themeVars.color.border.focus.default,
        borderWidth: themeVars.size.borderWidth[2],
        pointerEvents: "none",
      },
      "&:focus-visible::before": {
        visibility: "visible",
      },
      // Disabled state
      "&:disabled, &[aria-disabled='true']": {
        cursor: "not-allowed",
        opacity: themeVars.opacity.disabled,
      },
    },
  },
  variants: {
    size: {
      xl: [
        uiMDMedium,
        {
          height: themeVars.action.area["5xl"],
          borderRadius: themeVars.action.radius.object["5xl"],
          paddingInline: themeVars.action.padding["5xl"],
          gap: themeVars.action.gap["5xl"],
          selectors: {
            "&::before": {
              borderRadius: themeVars.action.radius.focus["5xl"],
            },
            "&::after": {
              content: "",
              position: "absolute",
              inset: 0,
            },
          },
        },
      ],
      lg: [
        uiMDMedium,
        {
          height: themeVars.action.area["4xl"],
          borderRadius: themeVars.action.radius.object["4xl"],
          paddingInline: themeVars.action.padding["4xl"],
          gap: themeVars.action.gap["4xl"],
          selectors: {
            "&::before": {
              borderRadius: themeVars.action.radius.focus["4xl"],
            },
            "&::after": {
              content: "",
              position: "absolute",
              inset: 0,
            },
          },
          "@media": {
            "(pointer: coarse)": {
              selectors: {
                "&::after": {
                  insetBlock: calc.negate(themeVars.size.dimension[4]),
                },
              },
            },
          },
        },
      ],
      md: [
        uiMDMedium,
        {
          height: themeVars.action.area["3xl"],
          borderRadius: themeVars.action.radius.object["3xl"],
          paddingInline: themeVars.action.padding["3xl"],
          gap: themeVars.action.gap["3xl"],
          selectors: {
            "&::before": {
              borderRadius: themeVars.action.radius.focus["3xl"],
            },
            "&::after": {
              content: "",
              position: "absolute",
              inset: 0,
            },
          },
          "@media": {
            "(pointer: coarse)": {
              selectors: {
                "&::after": {
                  insetBlock: calc.negate(themeVars.size.dimension[8]),
                },
              },
            },
          },
        },
      ],
      sm: [
        uiSMMedium,
        {
          height: themeVars.action.area.xl,
          borderRadius: themeVars.action.radius.object.xl,
          paddingInline: themeVars.action.padding.xl,
          gap: themeVars.action.gap.xl,
          selectors: {
            "&::before": {
              borderRadius: themeVars.action.radius.focus.xl,
            },
            "&::after": {
              content: "",
              position: "absolute",
              inset: 0,
            },
          },
          "@media": {
            "(pointer: coarse)": {
              selectors: {
                "&::after": {
                  insetBlock: calc.negate(themeVars.size.dimension[12]),
                },
              },
            },
          },
        },
      ],
    },
    iconPosition: {
      start: {},
      end: {},
      none: {},
      alone: {},
    },
    fullWidth: {
      true: {
        width: "100%",
      },
    },
    loading: {
      true: {
        selectors: {
          "&&": {
            opacity: themeVars.opacity.loading,
          },
        },
      },
    },
  },
  compoundVariants: [
    // Icon-only (alone) square sizing per size
    {
      variants: { size: "xl", iconPosition: "alone" },
      style: {
        width: themeVars.action.area["5xl"],
        paddingInline: 0,
      },
    },
    {
      variants: { size: "lg", iconPosition: "alone" },
      style: {
        width: themeVars.action.area["4xl"],
        paddingInline: 0,
      },
    },
    {
      variants: { size: "md", iconPosition: "alone" },
      style: {
        width: themeVars.action.area["3xl"],
        paddingInline: 0,
      },
    },
    {
      variants: { size: "sm", iconPosition: "alone" },
      style: {
        width: themeVars.action.area.xl,
        paddingInline: 0,
      },
    },
  ],
});

// Named style exports for child elements
export const label = style({
  textAlign: "center",
});

export const icon = style({});

export const loadingIndicator = style({
  position: "absolute",
});

// Global styles: hide icon+label on loading
globalStyle(
  `${baseButtonClasses.classNames.variants.loading.true} ${icon}, ${baseButtonClasses.classNames.variants.loading.true} ${label}`,
  { visibility: "hidden" }
);

// Icon and loading indicator sizing per size (combined selectors)
// xl → 5xl
globalStyle(
  `${baseButtonClasses.classNames.variants.size.xl} ${icon}, ${baseButtonClasses.classNames.variants.size.xl} ${loadingIndicator}`,
  {
    width: themeVars.action.adornment["5xl"],
    height: themeVars.action.adornment["5xl"],
  }
);

// lg → 4xl
globalStyle(
  `${baseButtonClasses.classNames.variants.size.lg} ${icon}, ${baseButtonClasses.classNames.variants.size.lg} ${loadingIndicator}`,
  {
    width: themeVars.action.adornment["4xl"],
    height: themeVars.action.adornment["4xl"],
  }
);

// md → 3xl
globalStyle(
  `${baseButtonClasses.classNames.variants.size.md} ${icon}, ${baseButtonClasses.classNames.variants.size.md} ${loadingIndicator}`,
  {
    width: themeVars.action.adornment["3xl"],
    height: themeVars.action.adornment["3xl"],
  }
);

// sm → xl
globalStyle(
  `${baseButtonClasses.classNames.variants.size.sm} ${icon}, ${baseButtonClasses.classNames.variants.size.sm} ${loadingIndicator}`,
  {
    width: themeVars.action.adornment.xl,
    height: themeVars.action.adornment.xl,
  }
);

// Exported types
export type Variants = NonNullable<RecipeVariants<typeof baseButtonClasses>>;

/** @deprecated Use `buttonClasses.size` from `@epicgames/eds-react` instead */
export const buttonSizeClasses = baseButtonClasses.classNames.variants.size;
