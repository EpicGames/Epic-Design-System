import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";

const trackPadding = themeVars.size.dimension[1];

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
    },
  },
});

export const switchContainer = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0, // Don't shrink on overflow
  selectors: {
    [`${root.classNames.variants.size.lg} &`]: {
      height: themeVars.control.boundingBox.area.square.lg,
      width: themeVars.control.boundingBox.area.rectangle.lg,
    },
    [`${root.classNames.variants.size.md} &`]: {
      height: themeVars.control.boundingBox.area.square.md,
      width: themeVars.control.boundingBox.area.rectangle.md,
    },
    [`${root.classNames.variants.size.sm} &`]: {
      height: themeVars.control.boundingBox.area.square.sm,
      width: themeVars.control.boundingBox.area.rectangle.sm,
    },
    [`${root.classNames.variants.noLabel.true} &`]: {
      position: "relative", // NoLabel version: This is for some reason needed to not make the whole container used for the component clickable on mobile (the full page was clickable in storybook even though root container didn't fill it)
    },
  },
});

export const switchElement = recipe({
  base: {
    alignItems: "center",
    backgroundColor: themeVars.color.background.fill.input,
    borderColor: themeVars.color.border.strong.default,
    borderRadius: themeVars.size.borderRadius.full,
    borderStyle: "solid",
    borderWidth: themeVars.size.borderWidth.ui.sm,
    boxSizing: "border-box",
    cursor: "pointer",
    padding: trackPadding,
    flexShrink: 0, // Don't shrink on overflow
    // Structural, not size-specific: identical across every size variant, and
    // `size={false}` must not collapse the track to zero width.
    width: "100%",
    transitionProperty: "background-color, border-color",
    transitionDuration: themeVars.animation.hover.sm,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
    selectors: {
      "&[data-state='checked']": {
        flexDirection: "row-reverse",
        backgroundColor: themeVars.color.background.fill.accent.primary.default,
        borderColor: themeVars.color.background.fill.accent.primary.default,
        padding: trackPadding,
      },
      "&[data-state='checked']:hover:not(:disabled)": {
        backgroundColor: themeVars.color.background.fill.accent.primary.hover,
        borderColor: themeVars.color.background.fill.accent.primary.hover,
      },
      "&[data-state='checked']:disabled": {
        backgroundColor: themeVars.color.background.fill.disabled.secondary,
        borderColor: "transparent",
      },
      "&:focus-visible": {
        outline: `${themeVars.size.dimension[2]} solid ${themeVars.color.border.focus.default}`,
        outlineOffset: themeVars.size.dimension[2],
      },
      "&[data-state='unchecked']:hover:not(:disabled)": {
        borderColor: themeVars.color.border.strong.hover,
      },
      "&:disabled": {
        cursor: "not-allowed",
        opacity: themeVars.opacity.disabled,
      },
    },
  },
  variants: {
    size: {
      lg: {
        gap: themeVars.control.icon.padding.lg,
        height: themeVars.control.device.area.square.lg,
        selectors: {
          // target area for switch only
          [`${root.classNames.variants.noLabel.true} &::after`]: {
            content: "",
            position: "absolute",
            inset: "0 0",
          },
        },
      },
      md: {
        gap: themeVars.control.icon.padding.md,
        height: themeVars.control.device.area.square.md,
        selectors: {
          // target area for switch only
          [`${root.classNames.variants.noLabel.true} &::after`]: {
            content: "",
            position: "absolute",
            inset: "0 0",
          },
        },
      },
      sm: {
        gap: themeVars.control.icon.padding.sm,
        height: themeVars.control.device.area.square.sm,
        selectors: {
          // target area for switch only
          [`${root.classNames.variants.noLabel.true} &::after`]: {
            content: "",
            position: "absolute",
            inset: `${calc.negate(themeVars.size.dimension[2])} 0`,
          },
        },
      },
    },
  },
});

export const thumb = style({
  backgroundColor: themeVars.color.foreground.secondary,
  borderRadius: themeVars.size.borderRadius.full,
  // The handle recolors on the track's hover and on checked, so it needs its own
  // declaration — without it the handle snaps while the track eases.
  transitionProperty: "background-color",
  transitionDuration: themeVars.animation.hover.sm,
  transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
  selectors: {
    ["&[data-state='checked']"]: {
      backgroundColor: themeVars.color.foreground.onAccent.primary,
    },
    [`${switchElement.classNames.base}[data-state='checked']:disabled &`]: {
      backgroundColor: themeVars.color.foreground.disabled.inverse,
    },
    [`${switchElement.classNames.base}[data-state='unchecked']:hover:not(:disabled) &`]:
      {
        backgroundColor: themeVars.color.foreground.primary,
      },
    [`${switchElement.classNames.variants.size.lg} &`]: {
      width: themeVars.control.handle.area.lg,
      height: themeVars.control.handle.area.lg,
    },
    [`${switchElement.classNames.variants.size.md} &`]: {
      width: themeVars.control.handle.area.md,
      height: themeVars.control.handle.area.md,
    },
    [`${switchElement.classNames.variants.size.sm} &`]: {
      width: themeVars.control.handle.area.sm,
      height: themeVars.control.handle.area.sm,
    },
  },
});

export const labelWrapper = style({
  cursor: "pointer",
  position: "relative",
  gap: themeVars.control.gap,
  "@media": {
    "(pointer: coarse)": {
      selectors: {
        "&::after": {
          content: "",
          position: "absolute",
          inset: `${calc.negate(themeVars.size.dimension[12])} 0`,
        },
        [`${root.classNames.variants.size.sm} &::after`]: {
          content: "",
          position: "absolute",
          inset: `${calc.negate(themeVars.size.dimension[14])} 0`,
        },
      },
    },
    "not (pointer: coarse)": {
      selectors: {
        [`${root.classNames.variants.size.sm} &::after`]: {
          content: "",
          position: "absolute",
          inset: `${calc.negate(themeVars.size.dimension[2])} 0`,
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
      color: themeVars.color.foreground.disabled.default,
    },
  },
});

export const checkIcon = style({
  pointerEvents: "none",
  selectors: {
    [`${switchElement.classNames.base}:disabled &`]: {
      color: themeVars.color.foreground.disabled.inverse,
    },
    [`${root.classNames.variants.size.lg} &`]: {
      height: themeVars.control.icon.secondary.lg,
      width: themeVars.control.icon.secondary.lg,
    },
    [`${root.classNames.variants.size.md} &`]: {
      height: themeVars.control.icon.secondary.md,
      width: themeVars.control.icon.secondary.md,
    },
    [`${root.classNames.variants.size.sm} &`]: {
      height: themeVars.control.icon.secondary.sm,
      width: themeVars.control.icon.secondary.sm,
    },
  },
});

export const xIcon = style({
  color: themeVars.color.foreground.secondary,
  pointerEvents: "none",
  selectors: {
    [`${switchElement.classNames.base}:disabled &`]: {
      color: themeVars.color.foreground.disabled.default,
    },
    [`${root.classNames.variants.size.lg} &`]: {
      height: themeVars.control.icon.secondary.lg,
      width: themeVars.control.icon.secondary.lg,
    },
    [`${root.classNames.variants.size.md} &`]: {
      height: themeVars.control.icon.secondary.md,
      width: themeVars.control.icon.secondary.md,
    },
    [`${root.classNames.variants.size.sm} &`]: {
      height: themeVars.control.icon.secondary.sm,
      width: themeVars.control.icon.secondary.sm,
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

export type Variants = NonNullable<RecipeVariants<typeof switchElement>>;
