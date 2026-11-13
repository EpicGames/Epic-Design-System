import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { globalStyle, style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import {
  popoverBackground,
  popoverBlur,
  popoverBorderColor,
  popoverBorderWidth,
  popoverRadius,
  popoverScroller,
  popoverSurface,
} from "../internal/popoverSurface.css";
import { menuZIndex } from "../internal/consts";
import { counterClasses } from "../Counter/Counter.css";
import { themeVars } from "../theme";
import { baseStyles, resetStyles } from "../internal/0-baseStyles.css";
import { dividerClasses } from "../Divider/Divider.css";

export const popover = style({});

// https://github.com/adobe/react-spectrum/issues/5231
globalStyle(`[data-testid="underlay"]:has(+ ${popover})`, {
  zIndex: menuZIndex,
});

export const submenuPopover = style({
  // Submenu positioning: overlap parent menu, starting edge touches ending edge of parent item
  // First item should be top-aligned with parent trigger item
  // Remove browser default focus outline
  outline: "none",
  selectors: {
    '&[data-placement="right"]': {
      marginInlineStart: calc.negate(
        themeVars.selection.submenu.dev.position.inlineStartEnd
      ),
      marginBlockStart: calc.negate(
        themeVars.selection.submenu.dev.position.blockStart
      ),
    },
    '&[data-placement="left"]': {
      marginInlineEnd: calc.negate(
        themeVars.selection.submenu.dev.position.inlineStartEnd
      ),
      marginBlockStart: calc.negate(
        themeVars.selection.submenu.dev.position.blockStart
      ),
    },
  },
});

const radius = {
  lg: themeVars.selection.radius.parent.xlNext,
  md: themeVars.selection.radius.parent.xlNext,
  sm: themeVars.selection.radius.parent.lgNext,
  fieldBasedLg: themeVars.selection.radius.parent["2xlNext"],
};

export const menuSurfaceVars = {
  [popoverBackground]: themeVars.color.material[300],
  [popoverBlur]: themeVars.effect.material.blur[75],
  [popoverBorderWidth]: themeVars.size.borderWidth.ui.sm,
  [popoverBorderColor]: themeVars.color.border.subdued,
};

export const menu = recipe({
  base: [
    resetStyles,
    popoverScroller,
    {
      colorScheme: "dark", // For dark-mode scrollbar
      boxSizing: "border-box",
      padding: themeVars.size.dimension[1],
      borderWidth: popoverBorderWidth,
      borderStyle: "solid",
      width: "100%",
      height: "auto", // Match height of parent Popover
      overflowY: "auto",
    },
  ],
  variants: {
    fieldBased: {
      true: {},
      false: {
        minWidth: "200px",
      },
    },
    size: {
      lg: {
        borderRadius: radius.lg,
      },
      md: {
        borderRadius: radius.md,
      },
      sm: {
        borderRadius: radius.sm,
      },
    },
  },
  compoundVariants: [
    {
      variants: {
        fieldBased: true,
        size: "lg",
      },
      style: {
        borderRadius: radius.fieldBasedLg,
      },
    },
  ],
});

// A scroll container does not clip its own classic scrollbar to its
// border-radius, so an ancestor clips it instead. The popover's shadow lives
// on this ancestor, because a shadow painted inside the clip would be cut off.
export const menuClip = recipe({
  base: [
    popoverSurface,
    {
      vars: menuSurfaceVars,
      display: "flex",
      overflow: "hidden",
      boxShadow: themeVars.shadow.bottom.md,
    },
  ],
  variants: {
    fieldBased: {
      true: {},
      false: {},
    },
    size: {
      lg: {
        borderRadius: radius.lg,
        vars: { [popoverRadius]: radius.lg },
      },
      md: {
        borderRadius: radius.md,
        vars: { [popoverRadius]: radius.md },
      },
      sm: {
        borderRadius: radius.sm,
        vars: { [popoverRadius]: radius.sm },
      },
    },
  },
  compoundVariants: [
    {
      variants: {
        fieldBased: true,
        size: "lg",
      },
      style: {
        borderRadius: radius.fieldBasedLg,
        vars: { [popoverRadius]: radius.fieldBasedLg },
      },
    },
  ],
});

export const menuItem = recipe({
  base: [
    baseStyles,
    resetStyles,
    {
      cursor: "pointer",
      position: "relative", // For focus highlight absolute positioning
      alignContent: "center",
      background: themeVars.color.background.fill.transparent.default,
      transitionProperty: "background-color",
      transitionDuration: themeVars.animation.hover.sm,
      transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
      selectors: {
        // If these are changed, also update estimateListItemHeight utility of ComboBox.
        [`${menu.classNames.variants.size.lg} &`]: {
          minHeight: themeVars.selection.area.child["2xl"],
          borderRadius: themeVars.selection.radius.child["2xlNext"],
          padding: `${themeVars.selection.paddingTopBottom.child["2xlNext"]} ${themeVars.selection.paddingStartEnd.child["2xlNext"]}`,
        },
        [`${menu.classNames.variants.size.md} &`]: {
          minHeight: themeVars.selection.area.child.xl,
          borderRadius: themeVars.selection.radius.child.xlNext,
          padding: `${themeVars.selection.paddingTopBottom.child.xlNext} ${themeVars.selection.paddingStartEnd.child.xlNext}`,
        },
        [`${menu.classNames.variants.size.sm} &`]: {
          minHeight: themeVars.selection.area.child.lg,
          borderRadius: themeVars.selection.radius.child.lgNext,
          padding: `${themeVars.selection.paddingTopBottom.child.lg} ${themeVars.selection.paddingStartEnd.child.lg}`,
        },
        "&[data-hovered], &[data-focus-visible], &[data-focus=true], &:hover:not([data-disabled])":
          {
            background: themeVars.color.background.fill.transparent.hover,
          },
        ":has(&[data-focus=true]) &:not([data-focus=true]):hover:not([data-disabled])":
          {
            background: "transparent",
          },
      },
    },
  ],
  variants: {
    disabled: {
      true: {
        opacity: themeVars.opacity.disabled,
        cursor: "not-allowed",
        pointerEvents: "all",
        background: themeVars.color.background.fill.disabled.tertiary,
        color: themeVars.color.foreground.disabled.default,
        "& svg": {
          color: themeVars.color.foreground.disabled.default,
        },
      },
    },
    infoMessage: {
      true: {
        display: "block",
        opacity: themeVars.opacity.disabled,
        cursor: "default",
        background: themeVars.color.background.fill.disabled.tertiary,
        color: themeVars.color.foreground.disabled.default,
        pointerEvents: "none",
      },
    },
  },
});

// Wrapper needed to align check icon with first line of (centered) text.
export const menuItemContent = style({
  minHeight: themeVars.selection.adornmentNext,
  minWidth: themeVars.selection.adornmentNext,
  overflowWrap: "break-word",
  userSelect: "none",
  display: "flex",
  gap: themeVars.selection.gap.child,
});

export const label = style({
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: themeVars.size.dimension[4],
  selectors: {
    [`${menuItem.classNames.variants.disabled.true} &`]: {
      color: themeVars.color.foreground.disabled.default,
    },
    // if there is any menu item with a counter, add some padding to the end of the label to make the counter be outside of the label (when single number).
    [`:has(${counterClasses.classNames.variants.size.lg}) ${menuItemContent} &`]:
      {
        paddingInlineEnd: themeVars.status.area.lg,
      },
    [`:has(${counterClasses.classNames.variants.size.md}) ${menuItemContent} &`]:
      {
        paddingInlineEnd: themeVars.status.area.md,
      },
    [`:has(${counterClasses.classNames.variants.size.sm}) ${menuItemContent} &`]:
      {
        paddingInlineEnd: themeVars.status.area.sm,
      },
    // remove the extra label padding for any element with counter
    [`${menuItemContent}:has(${counterClasses.classNames.base}) &`]: {
      paddingInlineEnd: 0,
    },
  },
});

globalStyle(`${menuItemContent} mark`, {
  backgroundColor: themeVars.color.transparent.paletteAlpha.yellow["020"],
  color: themeVars.color.foreground.primary,
});

export const selectedIcon = style({
  display: "flex",
  width: themeVars.selection.adornmentNext,
  height: themeVars.selection.adornmentNext,
  color: themeVars.color.foreground.accent,
  flexShrink: 0,
  justifyContent: "center",
  alignItems: "center",
});

export const selectedPlaceholder = style({
  height: themeVars.selection.adornmentNext,
  width: themeVars.selection.adornmentNext,
  flexShrink: 0,
});

// Presentational checkbox indicator for multi-select menu items. The accessible
// state (`menuitemcheckbox` + `aria-checked`) lives on the react-aria menu item
// itself; this box is decorative. Tokens mirror `Checkbox.css.ts` so the visual
// stays in sync with the real Checkbox component.
export const menuItemCheckbox = recipe({
  base: [
    resetStyles,
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      borderStyle: "solid",
      borderWidth: themeVars.size.borderWidth.ui.sm,
      borderColor: themeVars.color.border.strong.default,
      backgroundColor: themeVars.color.background.fill.input,
      color: themeVars.color.foreground.onAccent.primary,
    },
  ],
  variants: {
    size: {
      lg: {
        width: themeVars.control.device.area.square.lg,
        height: themeVars.control.device.area.square.lg,
        borderRadius: themeVars.control.radius.object.lg,
      },
      md: {
        width: themeVars.control.device.area.square.md,
        height: themeVars.control.device.area.square.md,
        borderRadius: themeVars.control.radius.object.md,
      },
      sm: {
        width: themeVars.control.device.area.square.sm,
        height: themeVars.control.device.area.square.sm,
        borderRadius: themeVars.control.radius.object.sm,
      },
    },
    checked: {
      true: {
        backgroundColor: themeVars.color.background.fill.accent.primary.default,
        borderColor: themeVars.color.background.fill.accent.primary.default,
      },
      false: {},
    },
    disabled: {
      true: {
        opacity: themeVars.opacity.disabled,
      },
      false: {},
    },
  },
  compoundVariants: [
    {
      variants: { checked: true, disabled: true },
      style: {
        backgroundColor: themeVars.color.background.fill.disabled.secondary,
        borderColor: themeVars.color.background.fill.disabled.secondary,
        color: themeVars.color.foreground.disabled.inverse,
      },
    },
  ],
});

export const menuDivider = style([
  dividerClasses({ vertical: false, variant: "lowEmphasis" }),
]);

export const menuSection = recipe({
  base: {},
  variants: {
    size: {
      lg: {
        padding: themeVars.selection.padding.parent.xlNext,
      },
      md: {
        padding: themeVars.selection.padding.parent.xlNext,
      },
      sm: {
        padding: themeVars.selection.padding.parent.lgNext,
      },
    },
    fieldBased: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    {
      variants: {
        fieldBased: true,
        size: "lg",
      },
      style: {
        padding: themeVars.selection.padding.parent["2xlNext"],
      },
    },
  ],
});

export const menuSectionHeader = style({
  display: "flex",
  alignItems: "center",
  background: themeVars.color.background.fill.transparent.default,
  selectors: {
    [`${menuSection.classNames.variants.size.lg} &`]: {
      height: themeVars.selection.area.header["2xl"],
      paddingInline: themeVars.selection.paddingStartEnd.child["2xlNext"],
    },
    [`${menuSection.classNames.variants.size.md} &`]: {
      height: themeVars.selection.area.header.xl,
      paddingInline: themeVars.selection.paddingStartEnd.child.xlNext,
    },
    [`${menuSection.classNames.variants.size.sm} &`]: {
      height: themeVars.selection.area.header.lg,
      paddingInline: themeVars.selection.paddingStartEnd.child.lg,
    },
  },
});

// Hide empty menu. Needed for ComboBox when noOptionsLabel is not set and there's no options.
globalStyle(`${menu()}:empty`, {
  display: "none",
});

globalStyle(`a.${menuItem.classNames.base}`, {
  display: "flex",
});

export type SizeVariant = NonNullable<RecipeVariants<typeof menu>>["size"];
