import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";
import { resetStyles } from "../internal/0-baseStyles.css";
import { uiMD } from "../Text/variant-styles/ui.css";

const { color, size } = themeVars;

export const icon = style({});

export const root = recipe({
  base: {
    backgroundColor: color.background.fill.input,
    borderColor: color.border.strong.default,
    borderWidth: size.borderWidth.ui.sm,
    borderStyle: "solid",
    minWidth: themeVars.input.numberStepper.minWidth,
    boxSizing: "border-box",
    cursor: "text",
    transitionProperty: "border-color",
    transitionDuration: themeVars.animation.hover.sm,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
    selectors: {
      "&:has(input:focus-visible)": {
        outline: `${size.borderWidth.focus} solid ${color.border.focus.default}`,
        outlineOffset: size.dimension[2],
      },
    },
  },
  compoundVariants: [
    {
      variants: {
        readOnly: false,
        disabled: false,
      },
      style: {
        selectors: {
          "&:hover": {
            borderColor: color.border.strong.hover,
          },
        },
      },
    },
    {
      variants: {
        error: true,
        disabled: false,
      },
      style: {
        borderColor: color.border.critical.default,
      },
    },
    {
      variants: {
        error: true,
        disabled: false,
        readOnly: false,
      },
      style: {
        selectors: {
          "&:hover": {
            borderColor: color.border.critical.hover,
          },
        },
      },
    },
  ],
  variants: {
    error: {
      true: {},
      false: {},
    },
    disabled: {
      true: {
        selectors: {
          "&:hover": {
            cursor: "not-allowed",
          },
        },
      },
      false: {},
    },
    readOnly: {
      true: {},
      false: {},
    },
    size: {
      sm: {
        height: themeVars.input.area.standard.sm,
        paddingInline: themeVars.input.paddingStartEnd.standard.sm,
        borderRadius: themeVars.input.radius.object.sm,
      },
      md: {
        height: themeVars.input.area.standard.md,
        paddingInline: themeVars.input.paddingStartEnd.standard.md,
        borderRadius: themeVars.input.radius.object.md,
      },
      lg: {
        height: themeVars.input.area.standard.lg,
        paddingInline: themeVars.input.paddingStartEnd.standard.lg,
        borderRadius: themeVars.input.radius.object.lg,
      },
    },
  },
});

export const input = style([
  resetStyles,
  uiMD,
  {
    textAlign: "center",
    minWidth: 32,
    backgroundColor: "transparent",
    color: color.foreground.primary,
    // @ts-ignore
    "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
      "-webkit-appearance": "none",
      margin: 0,
    },
    "&[type=number]": {
      "-moz-appearance": "textfield",
    },
    selectors: {
      [`${root.classNames.variants.error.true} &`]: {
        minWidth: "1px",
        // eslint-disable-next-line custom/prefer-logical-properties -- Preserve physical left alignment in the native number input error layout; changing RTL alignment requires separate visual validation.
        textAlign: "left",
      },
      [`${root.classNames.variants.disabled.true} &`]: {
        cursor: "not-allowed",
        color: color.foreground.disabled.default,
      },
    },
  },
]);
