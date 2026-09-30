import { style, globalStyle } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import { resetStyles } from "../internal/0-baseStyles.css";
import { themeVars } from "../theme";

export const root = recipe({
  base: {
    display: "flex",
  },
  variants: {
    size: {
      lg: {},
      md: {},
      sm: {},
    },
    noLabel: {
      true: {},
      false: {},
    },
  },
});

export const labelWrapper = style({
  position: "relative", // This is for some reason needed to not make the whole container used for the component clickable on mobile (the full page was clickable in storybook even though root container didn't fill it)
  zIndex: 0,
  "@media": {
    "(pointer: coarse)": {
      selectors: {
        "&::after": {
          content: "",
          position: "absolute",
          inset: `${calc.negate(themeVars.size.dimension[12])} 0`,
          zIndex: -1,
        },
      },
    },
    "not (pointer: coarse)": {
      selectors: {
        [`${root.classNames.variants.size.sm} &::after`]: {
          content: "",
          position: "absolute",
          inset: `${calc.negate(themeVars.size.dimension[2])} 0`,
          zIndex: -1,
        },
      },
    },
  },
  selectors: {
    "&&": {
      display: "inline-flex",
      flexWrap: "nowrap",
      alignItems: "flex-start",
    },
    [`&:hover`]: {
      cursor: "pointer",
    },
    [`${root.classNames.base}[aria-disabled="true"] > &`]: {
      cursor: "not-allowed",
    },
  },
});

export const checkboxContainer = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0, // Don't shrink on overflow
    selectors: {
      [`${root.classNames.variants.noLabel.true} &`]: {
        position: "relative", // NoLabel version: This is for some reason needed to not make the whole container used for the component clickable on mobile (the full page was clickable in storybook even though root container didn't fill it)
      },
    },
  },
  variants: {
    size: {
      lg: {
        height: themeVars.control.boundingBox.area.square.lg,
        width: themeVars.control.boundingBox.area.square.lg,
      },
      md: {
        height: themeVars.control.boundingBox.area.square.md, // If changed, also update estimateListItemHeight utility of Combobox.
        width: themeVars.control.boundingBox.area.square.md,
      },
      sm: {
        height: themeVars.control.boundingBox.area.square.sm,
        width: themeVars.control.boundingBox.area.square.sm,
      },
    },
  },
});

export const checkbox = recipe({
  base: [
    resetStyles,
    {
      alignItems: "center",
      display: "flex",
      justifyContent: "center",
      borderStyle: "solid",
      backgroundColor: themeVars.color.background.fill.input,
      borderWidth: themeVars.size.borderWidth.ui.sm,
      borderColor: themeVars.color.border.strong.default,
      transitionProperty: "background-color, border-color",
      transitionDuration: themeVars.animation.hover.sm,
      transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
      selectors: {
        "&:hover:not([disabled])": {
          cursor: "pointer",
          borderColor: themeVars.color.border.strong.hover,
        },
        "&[disabled], &[data-disabled=true]": {
          cursor: "not-allowed",
          opacity: themeVars.opacity.disabled,
          borderColor: themeVars.color.border.disabled,
        },
        "&:focus-visible": {
          outline: `${themeVars.size.dimension[2]} solid ${themeVars.color.border.focus.default}`,
          outlineOffset: themeVars.size.dimension[2],
        },
        '&[data-state="checked"]': {
          backgroundColor:
            themeVars.color.background.fill.accent.primary.default,
          borderColor: themeVars.color.background.fill.accent.primary.default,
        },
        '&[data-state="checked"][disabled], &[data-state="checked"][data-disabled=true]':
          {
            backgroundColor: themeVars.color.background.fill.disabled.secondary,
            border: "none",
          },
        '&[data-state="checked"]:not([disabled]):hover': {
          backgroundColor: themeVars.color.background.fill.accent.primary.hover,
          borderColor: themeVars.color.background.fill.accent.primary.hover,
        },
        '&[data-state="indeterminate"]': {
          backgroundColor:
            themeVars.color.background.fill.accent.primary.default,
          borderColor: themeVars.color.background.fill.accent.primary.default,
        },
        '&[data-state="indeterminate"][disabled]': {
          backgroundColor: themeVars.color.background.fill.disabled.secondary,
          border: "none",
        },
        '&[data-state="indeterminate"]:not([disabled]):hover': {
          backgroundColor: themeVars.color.background.fill.accent.primary.hover,
          borderColor: themeVars.color.background.fill.accent.primary.hover,
        },
      },
    },
  ],
  variants: {
    size: {
      lg: {
        width: themeVars.control.device.area.square.lg,
        height: themeVars.control.device.area.square.lg,
        borderRadius: themeVars.control.radius.object.lg,
        selectors: {
          // target area for checkbox only
          [`${root.classNames.variants.noLabel.true} &::after`]: {
            content: "",
            position: "absolute",
            inset: "0 0",
          },
        },
      },
      md: {
        width: themeVars.control.device.area.square.md,
        height: themeVars.control.device.area.square.md,
        borderRadius: themeVars.control.radius.object.md,
        selectors: {
          // target area for checkbox only
          [`${root.classNames.variants.noLabel.true} &::after`]: {
            content: "",
            position: "absolute",
            inset: "0 0",
          },
        },
      },
      sm: {
        width: themeVars.control.device.area.square.sm,
        height: themeVars.control.device.area.square.sm,
        borderRadius: themeVars.control.radius.object.sm,
        selectors: {
          // target area for checkbox only
          [`${root.classNames.variants.noLabel.true} &::after`]: {
            content: "",
            position: "absolute",
            inset: `${calc.negate(themeVars.size.dimension[2])} ${calc.negate(
              themeVars.size.dimension[2]
            )}`,
          },
        },
      },
    },
  },
});

export const label = style({
  overflowWrap: "anywhere",
  selectors: {
    [`${root.classNames.base}[aria-disabled="true"] &`]: {
      color: themeVars.color.foreground.disabled.default,
      opacity: themeVars.opacity.disabled,
    },
    [`${root.classNames.variants.size.lg} &`]: {
      marginBlockStart: themeVars.control.label.paddingTop.lg,
    },
    [`${root.classNames.variants.size.md} &`]: {
      marginBlockStart: themeVars.control.label.paddingTop.md,
    },
    [`${root.classNames.variants.size.sm} &`]: {
      marginBlockStart: themeVars.control.label.paddingTop.sm,
    },
  },
});

export const description = style({
  color: themeVars.color.foreground.secondary,
  overflowWrap: "anywhere",
  selectors: {
    [`${root.classNames.base}[aria-disabled="true"] &`]: {
      color: themeVars.color.foreground.disabled.default,
      opacity: themeVars.opacity.disabled,
    },
  },
});

globalStyle(
  `${root.classNames.base}[aria-disabled="true"] ${label} a, ${root.classNames.base}[aria-disabled="true"] ${description} a`,
  {
    color: themeVars.color.foreground.disabled.default,
    textDecoration: "none",
    pointerEvents: "none",
  }
);

globalStyle(
  `${root.classNames.base}[aria-disabled="true"] ${label} a:visited, ${root.classNames.base}[aria-disabled="true"] ${description} a:visited`,
  {
    color: themeVars.color.foreground.disabled.default,
  }
);

export const icon = style({
  color: themeVars.color.foreground.onAccent.primary,
  selectors: {
    [`${root.classNames.base}[aria-disabled="true"] &`]: {
      color: themeVars.color.foreground.disabled.inverse,
    },
    [`${root.classNames.variants.size.lg} &`]: {
      width: themeVars.control.icon.primary.lg,
      height: themeVars.control.icon.primary.lg,
    },
    [`${root.classNames.variants.size.md} &`]: {
      width: themeVars.control.icon.primary.md,
      height: themeVars.control.icon.primary.md,
    },
    [`${root.classNames.variants.size.sm} &`]: {
      width: themeVars.control.icon.primary.sm,
      height: themeVars.control.icon.primary.sm,
    },
  },
});

export type SizeVariant = NonNullable<RecipeVariants<typeof checkbox>>["size"];
