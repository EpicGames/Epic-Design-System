import { recipe } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { resetStyles } from "../internal/0-baseStyles.css";
import { uiMD, uiSM } from "../Text/variant-styles/ui.css";
import { animated } from "./SegmentedControl.css";

export const item = recipe({
  base: [
    resetStyles,
    {
      background: themeVars.color.background.fill.transparent.default,
      color: themeVars.color.foreground.secondary,
      display: "inline-flex",
      alignItems: "center",
      cursor: "pointer",
      gap: themeVars.size.dimension[8],
      justifyContent: "center",
      position: "relative", // For focus highlight absolute positioning
      overflow: "hidden",
      borderRadius: themeVars.size.borderRadius.full,
      height: "100%",
      flex: 1,
      zIndex: 1,
      transitionDuration: themeVars.animation.duration[150],
      transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
      transitionProperty: "color",
      selectors: {
        "&[data-state-eds='on'], &[aria-checked='true']": {
          color: themeVars.color.foreground.inverse,
          fontWeight: themeVars.font.weight.medium,
        },
        [`${animated.classNames.variants.animating.false} &:hover:not(:active):not(:disabled)[data-state-eds='off']`]:
          {
            color: themeVars.color.foreground.primary,
          },
        [`${animated.classNames.variants.animating.false} &:hover:not(:active):not(:disabled)[aria-pressed='true']`]:
          {
            color: themeVars.color.foreground.secondary,
          },
        [`${animated.classNames.variants.animating.false} &:hover:not(:disabled)[aria-pressed='true']`]:
          {
            color: themeVars.color.foreground.primary,
            backgroundColor:
              themeVars.color.background.fill.transparent.default,
          },
        [`${animated.classNames.variants.animating.false} &:disabled`]: {
          color: themeVars.color.foreground.disabled.default,
          backgroundColor: themeVars.color.background.fill.disabled.tertiary,
          cursor: "not-allowed",
          opacity: themeVars.opacity.disabled,
        },
        [`${animated.classNames.variants.animating.false} &[data-state-eds='on']:disabled`]:
          {
            backgroundColor: themeVars.color.background.fill.disabled.primary,
          },
        [`${animated.classNames.variants.animating.false} &[data-state-eds='off']:focus-visible::before`]:
          {
            zIndex: 1,
            content: "''",
            position: "absolute",
            inset: 0,
            borderColor: themeVars.color.border.focus.default,
            borderWidth: themeVars.size.borderWidth[2],
            borderStyle: "solid",
            borderRadius: themeVars.size.borderRadius.full,
          },
        [`${animated.classNames.variants.animating.false} &[data-state-eds='on']:focus-visible::before`]:
          {
            zIndex: 1,
            content: "''",
            position: "absolute",
            inset: themeVars.size.dimension[2],
            borderColor: themeVars.color.border.focus.inverse,
            borderWidth: themeVars.size.borderWidth[2],
            borderStyle: "solid",
            borderRadius: themeVars.size.borderRadius.full,
          },
        [`${animated.classNames.variants.animating.false} &[data-state-eds='on'], ${animated.classNames.variants.animating.false} &[aria-checked='true']`]:
          {
            backgroundColor: themeVars.color.background.fill.strong.default,
          },
        [`${animated.classNames.variants.animating.true} &`]: {
          backgroundColor: themeVars.color.background.fill.disabled.tertiary,
        },
      },
    },
  ],
  variants: {
    layout: {
      "icon-and-label": {
        columnGap: themeVars.size.dimension[8],
      },
      "icon-only": {},
      "label-only": {},
    },
    // Whether the parent group fills its container. Drives the segment flex for
    // the label layouts; `icon-only` is a no-op (its flex is left as the base).
    fullWidth: {
      true: {},
      false: {},
    },
    size: {
      md: [
        uiMD,
        {
          selectors: {
            "&&": {
              padding: `${themeVars.size.dimension[4]} ${themeVars.size.dimension[16]}`,
            },
          },
        },
      ],
      sm: [
        uiSM,
        {
          selectors: {
            "&&": {
              padding: `${themeVars.size.dimension[3]} ${themeVars.size.dimension[12]}`,
            },
          },
        },
      ],
    },
  },
  compoundVariants: [
    {
      variants: { layout: "icon-and-label", size: "md" },
      style: { columnGap: themeVars.selection.gap.internal.xl },
    },
    {
      variants: { layout: "icon-and-label", size: "sm" },
      style: { columnGap: themeVars.selection.gap.internal.lg },
    },
    // Label layouts, fullWidth: basis 0 ⇒ equal-width segments (current default).
    {
      variants: { layout: "label-only", fullWidth: true },
      style: { flex: "1 0 0" },
    },
    {
      variants: { layout: "icon-and-label", fullWidth: true },
      style: { flex: "1 0 0" },
    },
    // Label layouts, content-sized: grow/shrink from the content basis so each
    // segment sizes to its label, shrinking (and truncating) only when squeezed.
    {
      variants: { layout: "label-only", fullWidth: false },
      style: { flex: "1 1 auto" },
    },
    {
      variants: { layout: "icon-and-label", fullWidth: false },
      style: { flex: "1 1 auto" },
    },
  ],
});

export const truncate = style({
  whiteSpace: "nowrap",
  textOverflow: "ellipsis",
  overflow: "hidden",
});
