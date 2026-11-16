/* eslint-disable custom/prefer-logical-properties -- Preserve legacy physical cell padding and row-corner rounding; writing-mode conversion requires separate visual validation. */
import { style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { themeVars } from "../../theme";
import { resetStyles } from "../../internal/0-baseStyles.css";

export const table = style({
  borderSpacing: `0 ${themeVars.size.dimension[2]}`,
  width: "100%",
  color: themeVars.color.foreground.primary,
});

export const th = style([
  resetStyles,
  {
    height: themeVars.table.area.header, // It needs to be here instead of tableHeader for Safari.
    fontWeight: "normal",
    color: themeVars.color.foreground.secondary,
    minHeight: themeVars.table.area.header,
    padding: `0 ${themeVars.table.paddingStartEnd.cell}`,
    textAlign: "start",
    position: "relative", // For focus highlight absolute positioning
    transitionProperty: "background-color",
    transitionDuration: themeVars.animation.hover.lg,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
    selectors: {
      "&&": {
        backgroundColor: themeVars.color.background.fill.transparent.default,
      },
      "&:focus-visible::before": {
        content: "''",
        position: "absolute",
        inset: 0,
        borderColor: themeVars.color.border.focus.default,
        borderStyle: "solid",
        borderWidth: themeVars.size.borderWidth.focus,
        borderRadius: calc.subtract(
          themeVars.table.radius.focus,
          calc.multiply(2, themeVars.size.dimension[2])
        ),
        zIndex: 1,
      },
      "&[aria-sort]": {
        cursor: "pointer",
      },
      "&[aria-sort]:hover": {
        backgroundColor: themeVars.color.background.fill.transparent.hover,
      },
      "&[aria-sort]:active": {
        backgroundColor: themeVars.color.background.fill.transparent.press,
      },
    },
  },
]);

export const tbody = recipe({
  variants: {
    size: {
      lg: {},
      md: {},
    },
  },
});

export type TableBodyVariants = NonNullable<RecipeVariants<typeof tbody>>;

export const tr = style({
  outline: "none",
  position: "relative", // For focus highlight absolute positioning
  selectors: {
    [`${tbody.classNames.variants.size.md} &`]: {
      minHeight: themeVars.table.area.body,
      height: themeVars.table.area.body,
    },
    [`${tbody.classNames.variants.size.lg} &`]: {
      minHeight: themeVars.size.dimension[64],
      height: themeVars.size.dimension[64],
    },
    "&:focus-visible": {
      outlineOffset: calc.negate(themeVars.size.dimension[2]),
      outlineColor: themeVars.color.border.focus.default,
      outlineStyle: "solid",
      outlineWidth: themeVars.size.borderWidth.focus,
    },
    [`${tbody.classNames.base} &:first-child:focus-visible`]: {
      borderStartStartRadius: calc.subtract(
        themeVars.table.radius.focus,
        calc.multiply(2, themeVars.size.dimension[2])
      ),
      borderStartEndRadius: calc.subtract(
        themeVars.table.radius.focus,
        calc.multiply(2, themeVars.size.dimension[2])
      ),
    },
    "&:nth-last-child(1 of :not([hidden])):focus-visible": {
      borderEndStartRadius: calc.subtract(
        themeVars.table.radius.focus,
        calc.multiply(2, themeVars.size.dimension[2])
      ),
      borderEndEndRadius: calc.subtract(
        themeVars.table.radius.focus,
        calc.multiply(2, themeVars.size.dimension[2])
      ),
    },
    [`${tbody.classNames.base} &[aria-selected]`]: {
      cursor: "pointer",
    },
  },
});

const lastVisibleRow = `${tr}:nth-last-child(1 of :not([hidden]))`;

export const td = style({
  backgroundColor: themeVars.color.background.fill.faint,
  verticalAlign: "middle",
  outline: "none",
  position: "relative", // For focus highlight absolute positioning
  padding: `${themeVars.table.paddingTopBottom.bodyCell} ${themeVars.table.paddingStartEnd.cell}`,
  transitionProperty: "background-color",
  transitionDuration: themeVars.animation.hover.lg,
  transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
  selectors: {
    [`${tbody.classNames.variants.size.lg} &`]: {
      paddingTop: themeVars.size.dimension[20],
      paddingBottom: themeVars.size.dimension[20],
    },
    "&:focus-visible::before": {
      content: "''",
      position: "absolute",
      inset: 0,
      borderColor: themeVars.color.border.focus.default,
      borderStyle: "solid",
      borderWidth: themeVars.size.borderWidth.focus,
      zIndex: 1,
    },
    [`${tr}[aria-selected="true"] &, ${tr}[data-state-parent-selected="true"] &`]:
      {
        backgroundColor: themeVars.color.background.fill.subtle.default,
      },
    [`${tr}[aria-selected="false"]:hover &`]: {
      backgroundColor: themeVars.color.background.fill.subdued.hover,
    },
    [`${tr}[aria-selected="true"]:hover &`]: {
      backgroundColor: themeVars.color.background.fill.subtle.hover,
    },
    [`${tr}[aria-selected]:active &`]: {
      backgroundColor: themeVars.color.background.fill.subtle.press,
    },
    [`${tr}:first-child > &:first-child, ${tr}:first-child > &:first-child::before`]:
      {
        borderTopLeftRadius: themeVars.table.radius.body,
      },
    [`${tr}:first-child > &:last-child, ${tr}:first-child > &:last-child:before`]:
      {
        borderTopRightRadius: themeVars.table.radius.body,
      },
    [`${lastVisibleRow} > &:first-child, ${tr}:last-child > &:first-child:before`]:
      {
        borderBottomLeftRadius: themeVars.table.radius.body,
      },
    [`${lastVisibleRow} > &:last-child, ${tr}:last-child > &:last-child:before`]:
      {
        borderBottomRightRadius: themeVars.table.radius.body,
      },
  },
});
