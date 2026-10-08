import { style, globalStyle } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";

export const radioRoot = recipe({
  base: {
    display: "flex",
    position: "relative", // This is needed for mobile touch targets
  },
  variants: {
    size: {
      lg: {},
      md: {},
      sm: {},
    },
  },
});

export const radioContainer = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0, // Don't shrink on overflow
  selectors: {
    [`${radioRoot.classNames.variants.size.lg} &`]: {
      height: themeVars.control.boundingBox.area.square.lg,
      width: themeVars.control.boundingBox.area.square.lg,
    },
    [`${radioRoot.classNames.variants.size.md} &`]: {
      height: themeVars.control.boundingBox.area.square.md,
      width: themeVars.control.boundingBox.area.square.md,
    },
    [`${radioRoot.classNames.variants.size.sm} &`]: {
      height: themeVars.control.boundingBox.area.square.sm,
      width: themeVars.control.boundingBox.area.square.sm,
    },
  },
});

export const control = recipe({
  base: {
    borderRadius: "100%",
    borderStyle: "solid",
    display: "flex",
    placeItems: "center",
    placeContent: "center",
    backgroundColor: themeVars.color.background.fill.input,
    borderWidth: themeVars.size.borderWidth.ui.sm,
    borderColor: themeVars.color.border.strong.default,
    margin: 1,
    padding: 0,
    transitionProperty: "background-color, border-color",
    transitionDuration: themeVars.animation.hover.sm,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
    selectors: {
      "&:hover:not([disabled])": {
        borderColor: themeVars.color.border.strong.hover,
        cursor: "pointer",
      },
      "&:focus-visible": {
        outline: `${themeVars.size.dimension[2]} solid ${themeVars.color.border.focus.default}`,
        outlineOffset: themeVars.size.dimension[2],
      },
      "&[data-state='checked']": {
        backgroundColor: themeVars.color.background.fill.accent.primary.default,
        border: "none",
      },
      "&[data-state='checked']:hover:not([disabled])": {
        backgroundColor: themeVars.color.background.fill.accent.primary.hover,
        border: "none",
      },
      "&[data-state='checked'][disabled]": {
        backgroundColor: themeVars.color.background.fill.disabled.secondary,
        border: "none",
      },
      "&[disabled]": {
        backgroundColor: themeVars.color.background.fill.input,
        borderColor: themeVars.color.border.disabled,
        cursor: "not-allowed",
      },
    },
  },
  variants: {
    hasLabel: {
      false: {
        selectors: {
          "&[disabled]": {
            opacity: themeVars.opacity.disabled,
          },
        },
      },
    },
    size: {
      lg: {
        width: themeVars.control.device.area.circle.lg,
        height: themeVars.control.device.area.circle.lg,
      },
      md: {
        width: themeVars.control.device.area.circle.md,
        height: themeVars.control.device.area.circle.md,
      },
      sm: {
        width: themeVars.control.device.area.circle.sm,
        height: themeVars.control.device.area.circle.sm,
      },
    },
  },
});

export const indicator = style({
  backgroundColor: themeVars.color.foreground.onAccent.primary,
  borderRadius: themeVars.size.borderRadius.full,
  selectors: {
    "&[data-disabled='true']": {
      backgroundColor: themeVars.color.foreground.disabled.inverse,
    },
    [`${control.classNames.variants.size.lg} &`]: {
      width: themeVars.control.deviceInner.area.lg,
      height: themeVars.control.deviceInner.area.lg,
    },
    [`${control.classNames.variants.size.md} &`]: {
      width: themeVars.control.deviceInner.area.md,
      height: themeVars.control.deviceInner.area.md,
    },
    [`${control.classNames.variants.size.sm} &`]: {
      width: themeVars.control.deviceInner.area.sm,
      height: themeVars.control.deviceInner.area.sm,
    },
  },
});

export const labelWrapper = style({
  position: "relative",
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
        [`${radioRoot.classNames.variants.size.sm} &::after`]: {
          // ensure target area 24x24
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
    "&:hover": {
      cursor: "pointer",
    },
    "&[aria-disabled='true']": {
      cursor: "not-allowed",
      color: themeVars.color.foreground.disabled.default,
      opacity: themeVars.opacity.disabled,
    },
  },
});

export const label = style({
  overflowWrap: "anywhere",
  selectors: {
    [`${radioRoot.classNames.variants.size.lg} &`]: {
      marginBlockStart: themeVars.control.label.paddingTop.lg,
    },
    [`${radioRoot.classNames.variants.size.md} &`]: {
      marginBlockStart: themeVars.control.label.paddingTop.md,
    },
    [`${radioRoot.classNames.variants.size.sm} &`]: {
      marginBlockStart: themeVars.control.label.paddingTop.sm,
    },
  },
});

export const disabled = style({
  color: themeVars.color.foreground.disabled.default,
});

export const description = style({
  color: themeVars.color.foreground.secondary,
  overflowWrap: "anywhere",
});

globalStyle(
  `${radioRoot.classNames.base} [aria-disabled="true"] ${label} a:visited, ${radioRoot.classNames.base} [aria-disabled="true"] ${description} a:visited`,
  {
    color: themeVars.color.foreground.disabled.default,
  }
);

globalStyle(
  `${radioRoot.classNames.base} [aria-disabled="true"] ${description} a, ${radioRoot.classNames.base} [aria-disabled="true"] ${label} a`,
  {
    color: themeVars.color.foreground.disabled.default,
    textDecoration: "none",
    pointerEvents: "none",
  }
);

export type SizeVariant = NonNullable<RecipeVariants<typeof radioRoot>>["size"];
