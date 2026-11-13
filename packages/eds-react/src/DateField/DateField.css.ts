import { globalStyle, style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { recipe } from "@vanilla-extract/recipes";
import { popoverRadius, popoverSurface } from "../internal/popoverSurface.css";
import { menuSurfaceVars } from "../Menu/Menu.css";
import { themeVars } from "../theme";
import { menuZIndex } from "../internal/consts";
import { resetStyles } from "../internal/0-baseStyles.css";
import { textClasses } from "../Text/Text.css";
import { textVariants as textVariantsClasses } from "../Text/variant-styles";

const cellVars = {
  size: themeVars.action.area["4xl"],
  gap: themeVars.size.dimension[4],
};

export const root = recipe({
  variants: {
    readOnly: {
      true: {
        opacity: themeVars.opacity.readOnly,
      },
    },
  },
});

export const adornmentContainer = style({
  flexShrink: 0,
});

const menuVars = {
  content: calc.add(
    calc.multiply(cellVars.size, 7),
    calc.multiply(cellVars.gap, 6)
  ),
  padding: themeVars.selection.padding.rectangle.xl,
  radius: themeVars.selection.radius.parent.xlNext,
};

export const rangeDateSeparator = style({
  width: 14,
});

export const field = recipe({
  base: {
    paddingInlineEnd: themeVars.input.paddingStartEnd.standard.sm,
  },
  variants: {
    rangeSelector: {
      true: {
        gap: themeVars.size.dimension[8],
      },
      false: {},
    },
  },
});

export const input = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    gap: themeVars.size.dimension[1],
    width: "100%",
  },
  variants: {
    rangeSelector: {
      true: {
        width: "auto",
        selectors: {
          "&&&": {
            paddingInline: 0,
          },
          "&&:first-child": {
            paddingInlineStart: themeVars.size.dimension[12],
          },
        },
      },
      false: {},
    },
  },
});

export const inputSegment = style([
  resetStyles,
  {
    fontVariantNumeric: "tabular-nums",
    selectors: {
      "&[data-placeholder]": {
        color: themeVars.color.foreground.secondary,
      },
      "&[data-type='literal'][data-disabled='true']": {
        color: themeVars.color.foreground.disabled.default,
      },
      "&:focus": {
        backgroundColor: themeVars.color.background.fill.accent.primary.default,
        color: themeVars.color.foreground.inverse,
        outline: "none",
        borderRadius: themeVars.size.borderRadius[2],
        caretColor: "transparent",
      },
    },
  },
]);

export const popover = style([
  textClasses.classNames.base,
  { zIndex: menuZIndex },
]);

export const popoverClip = style([
  popoverSurface,
  {
    vars: { ...menuSurfaceVars, [popoverRadius]: menuVars.radius },
    overflow: "hidden",
    boxShadow: themeVars.shadow.bottom.md,
    borderRadius: menuVars.radius,
  },
]);

export const menu = style({
  paddingBlock: menuVars.padding,
  paddingInline: themeVars.selection.padding.rectangle.xl,
  borderRadius: menuVars.radius,
  selectors: {
    "&&": {
      boxSizing: "content-box",
      // Use static width to reserve space for the scrollbar
      width: calc.subtract(
        calc.add(menuVars.content, calc.multiply(menuVars.padding, 2)),
        calc.multiply(2, menuVars.padding)
      ),
    },
  },
});

export const calendar = style({
  // Use static width to reserve space for the scrollbar
  width: menuVars.content,
  marginInline: "auto",
});

export const header = style({
  height: cellVars.size,
  cursor: "default",
});

export const grid = style({
  tableLayout: "fixed", // Equal width columns
  borderSpacing: cellVars.gap,
  marginInline: calc.negate(cellVars.gap),
  marginBlockEnd: calc.negate(cellVars.gap),
  // Compensate the amount of rows to avoid jumping
  selectors: {
    "&:has(tr:last-child:nth-child(4))": {
      paddingBlockEnd: calc.multiply(calc.add(cellVars.size, cellVars.gap), 2),
    },
    "&:has(tr:last-child:nth-child(5))": {
      paddingBlockEnd: calc.add(cellVars.size, cellVars.gap),
    },
  },
});

globalStyle(`${grid} td, ${grid} th`, {
  padding: 0,
  wordBreak: "break-all",
});

export const month = style([
  resetStyles,
  textVariantsClasses.uiLGBold,
  { color: themeVars.color.foreground.primary },
]);

export const week = style([
  textVariantsClasses.eyebrowSM,
  {
    width: cellVars.size,
    height: cellVars.size,
    color: themeVars.color.foreground.secondary,
    cursor: "default",
  },
]);

export const day = style([
  textVariantsClasses.uiMD,
  {
    color: themeVars.color.foreground.primary,
    width: cellVars.size,
    height: cellVars.size,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    borderRadius: themeVars.size.borderRadius.full,
    position: "relative",
    transitionProperty: "background-color, color",
    transitionDuration: themeVars.animation.hover.sm,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
    selectors: {
      '&:hover:not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"]), &[data-hovered]:not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"])':
        {
          backgroundColor: themeVars.color.background.fill.transparent.hover,
          color: themeVars.color.foreground.primary,
          fontWeight: "bold",
        },
      '&:active:not([data-disabled="true"]):not([data-unavailable="true"])': {
        backgroundColor: themeVars.color.background.fill.transparent.default,
      },
      '&[data-today="true"]': {
        backgroundColor: themeVars.color.background.fill.faint,
      },
      '&[data-today="true"]:active': {
        backgroundColor: themeVars.color.background.fill.faint,
      },
      '&[data-eds-selected="true"]:not([data-unavailable="true"]), &[data-selection-start="true"]:not([data-outside-month="true"]), &[data-selection-end="true"]:not([data-outside-month="true"])':
        {
          backgroundColor:
            themeVars.color.background.fill.accent.primary.default,
          color: themeVars.color.foreground.inverse,
        },
      [`${grid}[data-range="true"] &[data-selected="true"]:not([data-selection-end="true"]):not([data-selection-start="true"]):not([data-outside-month="true"])::before`]:
        {
          position: "absolute",
          content: "''",
          inset: 0,
          width: calc.add("100%", cellVars.gap),
          backgroundColor: `rgb(from ${themeVars.color.background.fill.accent.primary.default} r g b / 30%)`,
          zIndex: -1,
        },
      '&[data-selected="true"]:not([data-outside-month="true"])': {
        fontWeight: "bold",
      },
      '&[data-selection-start="true"]:not([data-selection-end="true"]):not([data-outside-month="true"])::before, &[data-selection-end="true"]:not([data-selection-start="true"]):not([data-outside-month="true"])::before':
        {
          position: "absolute",
          content: "''",
          inset: 0,
          width: calc.add(
            calc.subtract("100%", calc.divide(cellVars.size, 2)),
            cellVars.gap
          ),
          backgroundColor: `rgb(from ${themeVars.color.background.fill.accent.primary.default} r g b / 30%)`,
          zIndex: -1,
        },
      '&[data-selection-start="true"]:not([data-selection-end="true"]):not([data-outside-month="true"])::before':
        {
          insetInlineStart: calc.divide(cellVars.size, 2),
        },
      '&[data-selection-end="true"]:not([data-selection-start="true"]):not([data-outside-month="true"])::before':
        {
          insetInlineEnd: calc.divide(cellVars.size, 2),
        },
      '&[data-eds-selected="true"]:not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"]):hover, &[data-eds-selected="true"][data-hovered]:not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"]), &[data-selected="true"][data-selection-start="true"]:not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"]):hover, &[data-selected="true"][data-selection-start="true"][data-hovered]:not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"]), &[data-selected="true"][data-selection-end="true"]:not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"]):hover, &[data-selected="true"][data-selection-end="true"][data-hovered]:not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"])':
        {
          backgroundColor: themeVars.color.background.fill.accent.primary.hover,
          color: themeVars.color.foreground.inverse,
        },
      '&[data-eds-selected="true"]:not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"]):active':
        {
          backgroundColor: themeVars.color.background.fill.accent.primary.press,
        },
      '&[data-today="true"][data-unavailable="true"], &[data-eds-selected="true"][data-unavailable="true"]':
        {
          backgroundColor: themeVars.color.transparent.light[100],
          color: themeVars.color.foreground.disabled.inverse,
        },
      [`${grid}[data-range="true"] &[data-selected="true"]:not([data-selection-end="true"]):not([data-selection-start="true"]):not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"]):hover, ${grid}[data-range="true"] &[data-selected="true"][data-hovered]:not([data-selection-end="true"]):not([data-selection-start="true"]):not([data-outside-month="true"]):not([data-disabled="true"]):not([data-unavailable="true"])`]:
        {
          backgroundColor: `rgb(from ${themeVars.color.background.fill.transparent.hover} r g b / 15%)`,
          color: themeVars.color.foreground.primary,
        },
      '&[data-outside-month="true"]:not([data-unavailable="true"]):not([data-eds-selected="true"])':
        {
          color: themeVars.color.transparent.light["035"],
        },
      '&[data-disabled="true"]': {
        cursor: "default",
      },
      '&[data-unavailable="true"]': {
        backgroundColor: themeVars.color.background.fill.disabled.tertiary,
        color: themeVars.color.transparent.light["035"],
        opacity: themeVars.opacity.disabled,
        cursor: "not-allowed",
      },

      "&:focus-visible": {
        outlineStyle: "solid",
        outlineWidth: themeVars.size.borderWidth[2],
        outlineColor: themeVars.color.border.focus.default,
      },
    },
  },
]);

export const rangeCalendarButton = style({
  marginInlineStart: "auto",
});

export { visuallyHidden as srOnly } from "../base/VisuallyHidden/1-VisuallyHidden.css";
