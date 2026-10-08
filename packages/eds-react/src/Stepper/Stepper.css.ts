import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { resetStyles } from "../internal/0-baseStyles.css";
import { themeVars } from "../theme";

const { size, color } = themeVars;

// ── Linear styles ──────────────────────────────────────────────────────

export const step = recipe({
  base: {
    display: "flex",
    flex: 1,
  },
  variants: {
    layout: {
      vertical: {
        flexDirection: "column",
        position: "relative",
      },
      horizontal: {
        flexDirection: "row",
      },
    },
  },
});

export const root = style([
  resetStyles,
  {
    display: "flex",
    position: "relative",
  },
]);

export const stepLabel = recipe({
  variants: {
    layout: {
      horizontal: {
        textAlign: "center",
      },
      vertical: {
        textAlign: "start",
      },
    },
    status: {
      success: { color: color.foreground.success },
      error: { color: color.foreground.critical },
      current: { color: color.foreground.primary },
      next: { color: color.foreground.secondary },
    },
  },
});

export const track = recipe({
  base: {
    display: "flex",
  },
  variants: {
    layout: {
      vertical: {
        minHeight: size.dimension[12],
        width: size.borderWidth.ui.md,
        marginInlineStart: calc.subtract(
          calc.divide(themeVars.status.area.xl, 2),
          calc.divide(size.borderWidth.ui.md, 2)
        ),
      },
      horizontal: {
        height: size.borderWidth.ui.md,
        minWidth: size.dimension[12],
        justifyContent: "center",
        alignItems: "center",
        flexGrow: 1,
      },
    },
    variant: {
      previous: {
        backgroundColor: color.background.fill.success.primary,
      },
      next: {
        backgroundColor: color.background.fill.subtle.default,
      },
    },
    dir: {
      rtl: {},
      ltr: {},
    },
    hidden: {
      true: {},
    },
    start: {
      false: {},
    },
  },
  compoundVariants: [
    {
      variants: { layout: "horizontal", hidden: true },
      style: { visibility: "hidden" },
    },
    {
      variants: { layout: "vertical", start: false },
      style: {
        position: "absolute",
        insetBlockStart: themeVars.status.area.xl,
        insetBlockEnd: 0,
      },
    },
  ],
});

// Needed to reserve space for the end track (which is absolute positioned) in a vertical stepper
export const trackContainer = style({
  height: calc.multiply(size.dimension[12], 2),
});

export const stepLabelContainer = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  variants: {
    layout: {
      horizontal: {
        paddingInlineStart: themeVars.size.dimension[4],
        paddingInlineEnd: themeVars.size.dimension[4],
        justifyContent: "center",
        alignItems: "flex-start",
        alignSelf: "stretch",
      },
      vertical: {
        alignSelf: "start",
        marginBlockStart: themeVars.size.dimension[4],
      },
    },
  },
});

export const horizontalStep = style({
  flex: 1,
});

export const stepIndicator = recipe({
  base: {
    boxSizing: "border-box",
    width: themeVars.status.area.xl,
    height: themeVars.status.area.xl,
    borderStyle: "solid",
    borderWidth: size.borderWidth.ui.md,
    borderRadius: size.borderRadius.full,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    flexShrink: 0,
  },
  variants: {
    status: {
      next: {
        borderColor: color.border.subtle,
        backgroundColor: color.background.fill.transparent.default,
      },
      success: {
        borderWidth: 0,
        color: color.foreground.inverse,
        backgroundColor: color.background.fill.success.primary,
      },
      error: {
        color: color.foreground.critical,
        borderColor: color.border.critical.default,
        backgroundColor: color.background.fill.transparent.default,
      },
      current: {
        borderColor: color.palette.green[400],
        backgroundColor: color.background.fill.transparent.default,
      },
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof step>>;

// ── Radial styles ──────────────────────────────────────────────────────

export const radialRoot = style([resetStyles]);

export const svgContainer = style({
  position: "relative",
  flexShrink: 0,
  width: themeVars.status.track.areaMobile,
  height: themeVars.status.track.areaMobile,
});

export const svg = style({
  display: "block",
  width: "100%",
  height: "100%",
});

export const radialTrack = style({
  fill: "transparent",
  stroke: color.background.fill.subtle.default,
  strokeWidth: size.borderWidth[2],
});

export const indicator = recipe({
  base: {
    fill: "transparent",
    strokeWidth: size.borderWidth[2],
    strokeLinecap: "round",
    // Start arc from the top (12 o'clock position)
    transform: "rotate(-90deg)",
    transformOrigin: "50% 50%",
  },
  variants: {
    status: {
      default: {
        stroke: color.background.fill.success.primary,
      },
      error: {
        stroke: color.foreground.critical,
      },
    },
  },
});

export const centerText = style({
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const labels = style({
  display: "flex",
  flexDirection: "column",
  gap: size.dimension[4],
  minWidth: 0,
});

export const currentLabel = recipe({
  base: {},
  variants: {
    status: {
      default: {
        color: color.foreground.primary,
      },
      error: {
        color: color.foreground.critical,
      },
    },
  },
});

export const nextLabel = style({
  color: color.foreground.secondary,
});
