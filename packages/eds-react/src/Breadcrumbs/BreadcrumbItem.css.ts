import { style, globalStyle, createVar } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";
import { uiSM, uiMD, uiLG } from "../Text/variant-styles/ui.css";
import * as rootStyles from "./Breadcrumbs.css";

export const iconSizeVar = createVar();
export const iconAlignVar = createVar();

export const root = style({
  vars: {
    [iconSizeVar]: themeVars.size.dimension[12],
    [iconAlignVar]: "middle",
  },
});

export const link = recipe({
  base: {
    display: "inline",
    verticalAlign: iconAlignVar,
    textDecoration: "none",
    cursor: "pointer",
    transitionProperty: "color",
    transitionDuration: themeVars.animation.hover.sm,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
    selectors: {
      "&:focus-visible": {
        // Compensate outline offset
        borderRadius: calc.subtract(
          themeVars.size.borderRadius["5"],
          themeVars.size.dimension[4]
        ),
        outlineStyle: "solid",
        outlineWidth: themeVars.size.borderWidth.focus,
        outlineOffset: themeVars.size.dimension[4],
        outlineColor: themeVars.color.border.focus.default,
      },
    },
  },
  variants: {
    variant: {
      primary: {
        color: themeVars.color.foreground.accent,
        selectors: {
          "&:hover": {
            color: themeVars.color.foreground.onAccent.secondary,
          },
          "&:active": {
            color: themeVars.color.foreground.accent,
          },
        },
      },
      secondary: {
        color: themeVars.color.foreground.primary,
      },
    },
    size: {
      sm: uiSM,
      md: uiMD,
      lg: uiLG,
    },
    underlined: {
      true: {
        textDecoration: "underline",
        textUnderlineOffset: themeVars.size.dimension[3],
      },
    },
    disabled: {
      true: {
        color: themeVars.color.foreground.disabled.default,
        selectors: {
          "&:hover": {
            color: themeVars.color.foreground.disabled.default,
          },
          "&:active": {
            color: themeVars.color.foreground.disabled.default,
          },
        },
        opacity: themeVars.opacity.disabled,
        cursor: "not-allowed",
      },
    },
  },
});

globalStyle(`${root}:not(:last-child) ${link.classNames.base}`, {
  marginInlineEnd: calc.add(rootStyles.listGapVar, iconSizeVar),
});

export const icon = style({
  // Force icon to break with the last word
  marginInlineStart: calc.negate(iconSizeVar),
  verticalAlign: iconAlignVar,
  color: themeVars.color.transparent.light["035"],
  selectors: {
    "&&": {
      width: iconSizeVar,
      height: iconSizeVar,
    },
  },
});

globalStyle(`${root}:last-child ${icon}`, {
  display: "none",
});
