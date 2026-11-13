import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { globalStyle, style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";
import { resetStyles } from "../internal/0-baseStyles.css";
import { uiSM, uiMD } from "../Text/variant-styles/ui.css";
import { label as buttonLabel } from "../base/Button/1-Button.css";

export const root = recipe({
  base: [
    resetStyles,
    {
      color: themeVars.color.foreground.primary,
      display: "inline-flex",
      alignItems: "center",
      textRendering: "geometricPrecision",
      maxWidth: "fit-content",
      borderRadius: themeVars.size.borderRadius.full,
      textDecoration: "none",
      position: "relative",
      selectors: {
        "&:hover": {
          textDecoration: "none",
        },
        "&:focus-visible": {
          borderRadius: themeVars.size.borderRadius.full,
          outlineWidth: 0,
        },
        "&:focus-visible::before": {
          content: "''",
          position: "absolute",
          inset: calc.negate(themeVars.size.dimension[4]),
          borderStyle: "solid",
          borderColor: themeVars.color.border.focus.default,
          borderWidth: themeVars.size.borderWidth[2],
          borderRadius: themeVars.size.borderRadius.full,
        },
        "&&:is(button)": {
          paddingInlineStart: 0,
          paddingInlineEnd: 0,
          paddingBlockStart: 0,
          paddingBlockEnd: 0,
        },
      },
    },
  ],
  variants: {
    interactive: {
      true: {
        position: "relative",
        cursor: "pointer",
        selectors: {
          "&&": {
            transitionProperty: "background-color, color",
            transitionDuration: themeVars.animation.hover.sm,
            transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
          },
        },
      },
    },
    size: {
      sm: [
        uiSM,
        {
          gap: themeVars.size.dimension[2],
          height: themeVars.status.area["md"],
          "@media": {
            "(pointer: coarse)": {
              selectors: {
                "&::after": {
                  content: "",
                  position: "absolute",
                  inset: `${calc.negate(themeVars.size.dimension[12])} 0`,
                },
              },
            },
          },
          selectors: {
            "&&": {
              paddingInline: themeVars.status.padding.rectangle["md"],
              fontSize: themeVars.typography.ui.size.sm,
            },
            "&&:is(button,a)": {
              paddingInline: themeVars.status.padding.rectangle["md"],
            },
          },
        },
      ],
      md: [
        uiSM,
        {
          gap: themeVars.status.gap["lg"],
          height: themeVars.status.area["lg"],
          "@media": {
            "(pointer: coarse)": {
              selectors: {
                "&::after": {
                  content: "",
                  position: "absolute",
                  inset: `${calc.negate(themeVars.size.dimension[8])} 0`,
                },
              },
            },
          },
          selectors: {
            "&&": {
              paddingInline: themeVars.status.padding.rectangle["lg"],
              fontSize: themeVars.typography.ui.size.sm,
            },
            "&&:is(button,a)": {
              paddingInline: themeVars.status.padding.rectangle["lg"],
            },
          },
        },
      ],
      lg: [
        uiMD,
        {
          gap: themeVars.status.gap["2xl"],
          height: themeVars.status.area["2xl"],
          selectors: {
            "&&": {
              paddingInline: themeVars.status.padding.rectangle["2xl"],
              fontSize: themeVars.typography.ui.size.md,
            },
            "&&:is(button,a)": {
              paddingInline: themeVars.status.padding.rectangle["2xl"],
            },
          },
        },
      ],
    },
    color: {
      neutral: {},
      red: {},
      pink: {},
      purple: {},
      indigo: {},
      blue: {},
      lime: {},
      green: {},
      cyan: {},
      yellow: {},
      amber: {},
      orange: {},
      brown: {},
    },
    emphasis: {
      low: {},
      high: {
        fontWeight: themeVars.font.weight.medium,
      },
    },
  },
  compoundVariants: [
    // Low emphasis
    {
      variants: { emphasis: "low", color: "neutral" },
      style: {
        backgroundColor: themeVars.color.background.fill.subtle.default,
        color: themeVars.color.foreground.primary,
      },
    },
    {
      variants: { emphasis: "low", color: "red" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.red["020"],
        color: themeVars.color.foreground.onCritical.secondary,
      },
    },
    {
      variants: { emphasis: "low", color: "blue" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.blue["020"],
        color: themeVars.color.foreground.onAccent.secondary,
      },
    },
    {
      variants: { emphasis: "low", color: "lime" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.lime["020"],
        color: themeVars.color.palette.lime[500],
      },
    },
    {
      variants: { emphasis: "low", color: "yellow" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.yellow["020"],
        color: themeVars.color.palette.yellow[500],
      },
    },
    {
      variants: { emphasis: "low", color: "pink" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.pink["020"],
        color: themeVars.color.palette.pink[500],
      },
    },
    {
      variants: { emphasis: "low", color: "purple" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.purple["020"],
        color: themeVars.color.palette.purple[500],
      },
    },
    {
      variants: { emphasis: "low", color: "indigo" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.indigo["020"],
        color: themeVars.color.palette.indigo[500],
      },
    },
    {
      variants: { emphasis: "low", color: "cyan" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.cyan["020"],
        color: themeVars.color.palette.cyan[500],
      },
    },
    {
      variants: { emphasis: "low", color: "green" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.green["020"],
        color: themeVars.color.foreground.onSuccess.secondary,
      },
    },
    {
      variants: { emphasis: "low", color: "amber" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.amber["020"],
        color: themeVars.color.palette.amber[500],
      },
    },
    {
      variants: { emphasis: "low", color: "orange" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.orange["020"],
        color: themeVars.color.palette.orange[500],
      },
    },
    {
      variants: { emphasis: "low", color: "brown" },
      style: {
        backgroundColor: themeVars.color.transparent.paletteAlpha.brown["020"],
        color: themeVars.color.palette.brown[500],
      },
    },
    // High emphasis
    {
      variants: { emphasis: "high", color: "neutral" },
      style: {
        backgroundColor: themeVars.color.background.fill.strong.default,
        color: themeVars.color.foreground.inverse,
      },
    },
    {
      variants: { emphasis: "high", color: "red" },
      style: {
        backgroundColor: themeVars.color.palette.red[400],
        color: themeVars.color.palette.red[100],
      },
    },
    {
      variants: { emphasis: "high", color: "blue" },
      style: {
        backgroundColor: themeVars.color.palette.blue[400],
        color: themeVars.color.palette.blue[100],
      },
    },
    {
      variants: { emphasis: "high", color: "lime" },
      style: {
        backgroundColor: themeVars.color.palette.lime[400],
        color: themeVars.color.palette.lime[100],
      },
    },
    {
      variants: { emphasis: "high", color: "yellow" },
      style: {
        backgroundColor: themeVars.color.palette.yellow[400],
        color: themeVars.color.palette.yellow[100],
      },
    },
    {
      variants: { emphasis: "high", color: "pink" },
      style: {
        backgroundColor: themeVars.color.palette.pink[400],
        color: themeVars.color.palette.pink[100],
      },
    },
    {
      variants: { emphasis: "high", color: "purple" },
      style: {
        backgroundColor: themeVars.color.palette.purple[400],
        color: themeVars.color.palette.purple[100],
      },
    },
    {
      variants: { emphasis: "high", color: "indigo" },
      style: {
        backgroundColor: themeVars.color.palette.indigo[400],
        color: themeVars.color.palette.indigo[100],
      },
    },
    {
      variants: { emphasis: "high", color: "cyan" },
      style: {
        backgroundColor: themeVars.color.palette.cyan[400],
        color: themeVars.color.palette.cyan[100],
      },
    },
    {
      variants: { emphasis: "high", color: "green" },
      style: {
        backgroundColor: themeVars.color.palette.green[400],
        color: themeVars.color.palette.green[100],
      },
    },
    {
      variants: { emphasis: "high", color: "amber" },
      style: {
        backgroundColor: themeVars.color.palette.amber[400],
        color: themeVars.color.palette.amber[100],
      },
    },
    {
      variants: { emphasis: "high", color: "orange" },
      style: {
        backgroundColor: themeVars.color.palette.orange[400],
        color: themeVars.color.palette.orange[100],
      },
    },
    {
      variants: { emphasis: "high", color: "brown" },
      style: {
        backgroundColor: themeVars.color.palette.brown[400],
        color: themeVars.color.palette.brown[100],
      },
    },
    // Hover styles - Low emphasis
    {
      variants: { emphasis: "low", color: "neutral", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.background.fill.subtle.hover,
            color: themeVars.color.foreground.primary,
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.background.fill.subtle.press,
            color: themeVars.color.foreground.primary,
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "red", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.red[200],
            color: themeVars.color.foreground.onCritical.secondary,
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.red["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "blue", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.blue[200],
            color: themeVars.color.foreground.onAccent.secondary,
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.blue["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "lime", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.lime[200],
            color: themeVars.color.palette.lime[500],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.lime["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "yellow", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.yellow[200],
            color: themeVars.color.palette.yellow[500],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.yellow["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "pink", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.pink[200],
            color: themeVars.color.palette.pink[500],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.pink["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "purple", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.purple[200],
            color: themeVars.color.palette.purple[500],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.purple["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "indigo", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.indigo[200],
            color: themeVars.color.palette.indigo[500],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.indigo["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "cyan", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.cyan[200],
            color: themeVars.color.palette.cyan[500],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.cyan["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "green", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.green[200],
            color: themeVars.color.foreground.onSuccess.secondary,
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.green["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "amber", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.amber[200],
            color: themeVars.color.palette.amber[500],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.amber["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "orange", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.orange[200],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.orange["020"],
          },
        },
      },
    },
    {
      variants: { emphasis: "low", color: "brown", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.brown[200],
            color: themeVars.color.palette.brown[500],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor:
              themeVars.color.transparent.paletteAlpha.brown["020"],
          },
        },
      },
    },
    // Hover styles - High emphasis
    {
      variants: { emphasis: "high", color: "neutral", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.background.fill.strong.hover,
            color: themeVars.color.foreground.inverse,
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.background.fill.strong.press,
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "red", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.red[500],
            color: themeVars.color.palette.red[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.red[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "blue", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.blue[500],
            color: themeVars.color.palette.blue[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.blue[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "lime", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.lime[500],
            color: themeVars.color.palette.lime[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.lime[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "yellow", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.yellow[500],
            color: themeVars.color.palette.yellow[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.yellow[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "pink", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.pink[500],
            color: themeVars.color.palette.pink[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.pink[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "purple", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.purple[500],
            color: themeVars.color.palette.purple[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.purple[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "indigo", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.indigo[500],
            color: themeVars.color.palette.indigo[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.indigo[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "cyan", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.cyan[500],
            color: themeVars.color.palette.cyan[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.cyan[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "green", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.green[500],
            color: themeVars.color.palette.green[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.green[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "amber", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.amber[500],
            color: themeVars.color.palette.amber[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.amber[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "orange", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.orange[500],
            color: themeVars.color.palette.orange[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.orange[400],
          },
        },
      },
    },
    {
      variants: { emphasis: "high", color: "brown", interactive: true },
      style: {
        selectors: {
          "&:hover": {
            backgroundColor: themeVars.color.palette.brown[500],
            color: themeVars.color.palette.brown[100],
          },
          "&:active, &:active:focus-visible:not([aria-disabled])": {
            backgroundColor: themeVars.color.palette.brown[400],
          },
        },
      },
    },
  ],
  defaultVariants: {
    size: "md",
  },
});

// overriding Button and Link styles to match the design
globalStyle(`${root.classNames.base} .${buttonLabel}`, {
  display: "flex",
  alignItems: "center",
});

globalStyle(`${root.classNames.variants.size.sm} .${buttonLabel}`, {
  gap: themeVars.size.dimension[2],
});

globalStyle(`${root.classNames.variants.size.md} .${buttonLabel}`, {
  gap: themeVars.status.gap["lg"],
});

globalStyle(`${root.classNames.variants.size.lg} .${buttonLabel}`, {
  gap: themeVars.status.gap["2xl"],
});

export const label = style({
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  overflow: "hidden",
});

export const linkHint = style({
  selectors: {
    [`${root.classNames.variants.size.lg} &`]: {
      height: themeVars.status.icon.secondary["2xl"],
      width: themeVars.status.icon.secondary["2xl"],
    },
    [`${root.classNames.variants.size.md} &`]: {
      height: themeVars.status.icon.secondary.lg,
      width: themeVars.status.icon.secondary.lg,
    },
    [`${root.classNames.variants.size.sm} &`]: {
      height: themeVars.status.icon.secondary.md,
      width: themeVars.status.icon.secondary.md,
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof root>>;
