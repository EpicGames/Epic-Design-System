import { createVar, style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";
import { uiMD } from "../Text/variant-styles/ui.css";
import { baseStyles } from "../internal/0-baseStyles.css";

const trackHeight = createVar();
const thumbSize = createVar();
const thumbMargin = createVar();
const thumbBorder = createVar();

const colorTrack = createVar();
const colorRange = createVar();

export const slider = style({
  vars: {
    [trackHeight]: themeVars.size.dimension[2],
    [thumbSize]: themeVars.control.handle.area.md,
    [thumbMargin]: themeVars.size.dimension[4],
    [thumbBorder]: themeVars.size.borderWidth[2],
    [colorTrack]: themeVars.color.background.fill.subtle.default,
    [colorRange]: themeVars.color.background.fill.accent.primary.default,
  },
  display: "grid",
  gridTemplateAreas: `"label value"\n"control control"`,
  gridTemplateRows: "1fr 1fr",
  rowGap: themeVars.size.dimension[1],
  width: "100%",
  selectors: {
    "&[data-disabled='true']": {
      opacity: themeVars.opacity.disabled,
    },
  },
});

export const control = style({
  position: "relative",
  gridArea: "control",
  display: "flex",
  flexFlow: "column",
  justifyContent: "center",
  cursor: "pointer",
  "@media": {
    "(pointer: coarse)": {
      selectors: {
        "&::after": {
          content: "",
          position: "absolute",
          inset: `${calc.negate(themeVars.size.dimension[4])} 0`,
        },
      },
    },
  },
  selectors: {
    "&[data-disabled]": {
      cursor: "not-allowed",
    },
  },
});

const trackClip = [
  `0% 0%`,
  `0% 100%`,

  `calc(${thumbSize} / 2 + var(--clipstart) * (100% - ${thumbSize}) - (${thumbSize} / 2) - ${thumbMargin}) 100%`,
  `calc(${thumbSize} / 2 + var(--clipstart) * (100% - ${thumbSize}) - (${thumbSize} / 2) - ${thumbMargin}) 0%`,

  `calc(${thumbSize} / 2 + var(--clipstart) * (100% - ${thumbSize}) + (${thumbSize} / 2) + ${thumbMargin}) 0%`,
  `calc(${thumbSize} / 2 + var(--clipstart) * (100% - ${thumbSize}) + (${thumbSize} / 2) + ${thumbMargin}) 100%`,

  `100% 100%`,
  `100% 0%`,
].join(", ");

export const track = style({
  backgroundColor: colorTrack,
  height: trackHeight,
  borderRadius: themeVars.size.borderRadius.full,
  clipPath: `polygon(${trackClip})`,
  selectors: {
    "&[data-disabled]": {
      backgroundColor: themeVars.color.background.fill.disabled.secondary,
    },
  },
});

export const range = style({
  backgroundColor: colorRange,
  height: trackHeight,
  borderRadius: themeVars.size.borderRadius.full,
  position: "absolute",
  selectors: {
    "&[data-disabled]": {
      backgroundColor: themeVars.color.background.fill.disabled.secondary,
    },
  },
});

export const thumb = style([
  baseStyles,
  {
    backgroundColor: themeVars.color.background.fill.transparent.default,
    borderColor: themeVars.color.transparent.light["065"],
    borderRadius: thumbSize,
    borderStyle: "solid",
    borderWidth: thumbBorder,
    display: "block",
    height: thumbSize,
    width: thumbSize,
    insetBlockStart: thumbBorder,
    cursor: "grab",
    transitionProperty: "background-color",
    transitionDuration: themeVars.animation.hover.sm,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
    selectors: {
      "&:hover, &:focus-visible": {
        color: "white",
      },
      "&:active": {
        cursor: "grabbing",
        backgroundColor: "currentcolor",
      },
      "&:focus-visible": {
        backgroundColor: "currentcolor",
        outline: `${thumbBorder} solid white`,
        outlineOffset: thumbBorder,
      },
      "&[data-disabled]": {
        borderColor: themeVars.color.border.disabled,
        backgroundColor: themeVars.color.background.fill.disabled.tertiary,
        cursor: "not-allowed",
      },
    },
  },
]);

export const label = style({
  gridArea: "label",
});

export const autosizeInputRoot = style({
  gridArea: "value",
  justifySelf: "end",
  position: "relative", // For input field absolute positioning
  minWidth: themeVars.size.dimension[48],
  maxWidth: "100%",
  marginInlineEnd: calc.negate(themeVars.size.dimension[4]),
  marginBlockStart: calc.negate(themeVars.size.dimension[2]),
});

// Styles shared between the actual input field and the autosize helper, to ensure the helper has the same font size and padding for accurate sizing.
const baseInputStyles = style([
  uiMD,
  {
    textAlign: "end",
    paddingBlock: 0,
    paddingInline: themeVars.size.dimension[4],
    border: `${themeVars.size.borderWidth[2]} solid transparent`,
    borderRadius: themeVars.size.borderRadius[4],
  },
]);

export const autosizeInputSizer = style([
  baseInputStyles,
  {
    visibility: "hidden",
    whiteSpace: "nowrap",
  },
]);

export const autosizeInputField = style([
  baseStyles,
  baseInputStyles,
  {
    position: "absolute",
    inset: 0,
    backgroundColor: themeVars.color.background.fill.transparent.default,
    color: themeVars.color.foreground.secondary,
    outline: "none",
    width: "100%",
    transitionProperty: "background-color, color",
    transitionDuration: themeVars.animation.hover.sm,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
    selectors: {
      "&:hover:not(:disabled):not(:focus-visible)": {
        backgroundColor: themeVars.color.background.fill.transparent.hover,
        color: themeVars.color.foreground.primary,
      },
      "&:focus-visible": {
        color: themeVars.color.foreground.primary,
        backgroundColor: themeVars.color.background.fill.input,
        outline: `${themeVars.size.borderWidth.ui.sm} solid ${themeVars.color.border.focus.default}`,
      },
      "&[type=number]::-webkit-inner-spin-button": {
        appearance: "none",
      },
      "&:disabled": {
        cursor: "not-allowed",
        color: themeVars.color.foreground.disabled.default,
      },
    },
  },
]);
