// Copyright Epic Games, Inc. All Rights Reserved.
import { style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../../theme";
import { baseButtonClasses } from "../../base/Button/1-Button.css";

const { size, loading, iconPosition } = baseButtonClasses.classNames.variants;

export const outline = style({
  backgroundColor: themeVars.color.background.fill.transparent.default,
  color: themeVars.color.foreground.primary,
  borderColor: themeVars.color.border.strong.default,
  borderWidth: themeVars.size.borderWidth.ui.sm,
  borderStyle: "solid",
  transitionProperty: "background-color, border-color",
  transitionDuration: themeVars.animation.hover.sm,
  transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,

  selectors: {
    "&:hover, &:active:focus-visible:not([aria-disabled])": {
      background: themeVars.color.background.fill.transparent.default,
      borderColor: themeVars.color.border.strong.hover,
    },

    "&:active": {
      background: themeVars.color.background.fill.transparent.press,
      borderColor: themeVars.color.border.strong.press,
    },

    "&::before": {
      inset: calc.negate(
        calc.add(themeVars.size.dimension[4], themeVars.size.borderWidth.ui.sm)
      ),
    },

    "&:disabled, &[aria-disabled='true']": {
      backgroundColor: themeVars.color.background.fill.disabled.tertiary,
      color: themeVars.color.foreground.disabled.default,
      borderColor: themeVars.color.border.disabled,
    },

    [`${loading.true}&`]: {
      background: themeVars.color.background.fill.disabled.tertiary,
      borderColor: themeVars.color.border.strong.default,
    },

    // Size adjustments: XL
    [`${size.xl}&`]: {
      paddingBlock: calc.subtract(
        themeVars.size.dimension[12],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.xl}${iconPosition.none}:not(${iconPosition.alone})&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[20],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[20],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.xl}${iconPosition.start}&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[16],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[20],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.xl}${iconPosition.end}&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[20],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[16],
        themeVars.size.borderWidth[1]
      ),
    },

    // Size adjustments: LG
    [`${size.lg}&`]: {
      paddingBlockStart: calc.subtract(
        themeVars.size.dimension[8],
        themeVars.size.borderWidth[1]
      ),
      paddingBlockEnd: calc.subtract(
        themeVars.size.dimension[8],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.lg}${iconPosition.none}:not(${iconPosition.alone})&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[16],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[16],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.lg}${iconPosition.start}&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[12],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[16],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.lg}${iconPosition.end}&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[16],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[12],
        themeVars.size.borderWidth[1]
      ),
    },

    // Size adjustments: MD
    [`${size.md}&`]: {
      paddingBlockStart: calc.subtract(
        themeVars.size.dimension[4],
        themeVars.size.borderWidth[1]
      ),
      paddingBlockEnd: calc.subtract(
        themeVars.size.dimension[4],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.md}${iconPosition.none}:not(${iconPosition.alone})&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[12],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[12],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.md}${iconPosition.start}&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[8],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[12],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.md}${iconPosition.end}&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[12],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[8],
        themeVars.size.borderWidth[1]
      ),
    },

    // Size adjustments: SM
    [`${size.sm}&`]: {
      paddingBlockStart: calc.subtract(
        themeVars.size.dimension[2],
        themeVars.size.borderWidth[1]
      ),
      paddingBlockEnd: calc.subtract(
        themeVars.size.dimension[2],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.sm}${iconPosition.none}:not(${iconPosition.alone})&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[8],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[8],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.sm}${iconPosition.start}&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[6],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[8],
        themeVars.size.borderWidth[1]
      ),
    },
    [`${size.sm}${iconPosition.end}&`]: {
      paddingInlineStart: calc.subtract(
        themeVars.size.dimension[8],
        themeVars.size.borderWidth[1]
      ),
      paddingInlineEnd: calc.subtract(
        themeVars.size.dimension[6],
        themeVars.size.borderWidth[1]
      ),
    },
  },
});
