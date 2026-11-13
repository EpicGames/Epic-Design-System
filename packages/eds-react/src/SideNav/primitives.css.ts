import { createVar, fallbackVar, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";

export const treeIndentVar = createVar();
export const standardWidthVar = createVar();

export const root = style({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: themeVars.size.dimension[16],
});

export const shell = recipe({
  base: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
  },

  variants: {
    variant: {
      contained: {
        backgroundColor: themeVars.color.background.fill.faint,
        border: `${themeVars.size.borderWidth.ui.sm} solid ${themeVars.color.border.subdued}`,
        borderRadius: themeVars.navigation.radius.object.parent,
      },
      floating: {
        gap: themeVars.size.dimension[16],
        backgroundColor: "transparent",
      },
    },
    size: {
      narrow: {
        width: themeVars.navigation.area.parent,
        minWidth: themeVars.navigation.area.parent,
      },
      standard: {
        width: fallbackVar(standardWidthVar, "320px"),
        minWidth: fallbackVar(standardWidthVar, "320px"),
      },
    },
  },
  compoundVariants: [
    {
      variants: {
        variant: "floating",
        size: "narrow",
      },
      style: {
        gap: 0,
      },
    },
  ],
});

export const section = style({
  display: "flex",
  flexDirection: "column",
  selectors: {
    "&+&": {
      paddingBlockStart: 0,
    },
    [`${shell.classNames.variants.variant.contained}${shell.classNames.variants.size.narrow} &`]:
      {
        padding: themeVars.size.dimension[8],
      },
    [`${shell.classNames.variants.variant.contained}${shell.classNames.variants.size.standard} &`]:
      {
        paddingInline: themeVars.size.dimension[12],
        paddingBlock: themeVars.size.dimension[16],
      },
    [`${shell.classNames.variants.variant.floating}${shell.classNames.variants.size.narrow} &`]:
      {
        padding: themeVars.size.dimension[8],
      },
  },
});

export const listReset = style({
  boxSizing: "border-box",
  listStyle: "none",
  margin: 0,
  padding: 0,
  width: "100%",
  display: "flex",
  flexDirection: "column",
});

export const menu = style([
  listReset,
  {
    gap: themeVars.size.dimension[4],
  },
]);

/**
 * Shared base styles for interactive nav items (SideNavItem and SideNavTreeItem trigger).
 * Contains layout, appearance, focus, hover/active, and disabled states.
 */
export const interactiveItemBase = style({
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  gap: themeVars.size.dimension[8],
  height: themeVars.navigation.area.md,
  paddingInlineEnd: themeVars.size.dimension[16],
  borderRadius: themeVars.navigation.radius.object.md,
  backgroundColor: themeVars.color.background.fill.transparent.default,
  border: "none",
  cursor: "pointer",
  transitionProperty: "background-color",
  transitionDuration: themeVars.animation.hover.sm,
  transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
  textDecoration: "none",
  textAlign: "start",
  outline: "none",
  position: "relative",

  ":focus-visible": {
    outline: `${themeVars.size.borderWidth.focus} solid ${themeVars.color.border.focus.default}`,
    outlineOffset: themeVars.size.dimension.px[2],
  },

  selectors: {
    "&:hover:not([aria-disabled='true']):not(:disabled)": {
      backgroundColor: themeVars.color.background.fill.transparent.hover,
    },
    "&:active:not([aria-disabled='true']):not(:disabled)": {
      backgroundColor: themeVars.color.background.fill.transparent.press,
    },
    "&[aria-disabled='true']": {
      cursor: "not-allowed",
      opacity: themeVars.opacity.disabled,
    },
    "&:disabled": {
      cursor: "not-allowed",
      opacity: themeVars.opacity.disabled,
    },
  },
});

/** Selected state styles shared by interactive nav items */
export const selectedVariants = {
  true: {
    backgroundColor: themeVars.color.background.fill.subtle.default,

    selectors: {
      "&:hover:not([aria-disabled='true']):not(:disabled)": {
        backgroundColor: themeVars.color.background.fill.subtle.hover,
      },
      "&:active:not([aria-disabled='true']):not(:disabled)": {
        backgroundColor: themeVars.color.background.fill.subtle.press,
      },
    },
  },
  false: {},
} as const;

export const item = recipe({
  base: [
    interactiveItemBase,
    {
      paddingInlineStart: fallbackVar(
        treeIndentVar,
        themeVars.size.dimension[16]
      ),

      selectors: {
        [`${shell.classNames.variants.size.narrow} &`]: {
          paddingInline: themeVars.size.dimension[4],
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: themeVars.navigation.area.xl,
          width: themeVars.navigation.area.xl,
          gap: themeVars.size.dimension[4],
        },
      },
    },
  ],

  variants: {
    selected: selectedVariants,
  },
});

export const itemIconWrapper = style({
  width: themeVars.navigation.icon.md,
  height: themeVars.navigation.icon.md,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  color: themeVars.color.foreground.secondary,

  selectors: {
    [`${item.classNames.variants.selected.true} &`]: {
      color: themeVars.color.foreground.primary,
    },
    [`${item.classNames.base}[aria-disabled='true'] &, ${item.classNames.base}:disabled &`]:
      {
        color: themeVars.color.foreground.disabled.default,
      },
    [`${shell.classNames.variants.size.narrow} &`]: {
      width: themeVars.navigation.icon.xl,
      height: themeVars.navigation.icon.xl,
    },
  },
});

export const itemLabel = style({
  flex: "1 0 0",
  minWidth: 0,
  maxWidth: "100%",
  selectors: {
    [`${shell.classNames.variants.size.narrow} &`]: {
      flex: "initial",
    },
  },
});

export const itemEndAdornmentWrapper = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
});

export const chevronSpacer = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: themeVars.size.dimension[12],
  height: themeVars.size.dimension[12],
  flexShrink: 0,
});

export type ShellVariants = NonNullable<RecipeVariants<typeof shell>>;
export type SideNavVariant = NonNullable<ShellVariants["variant"]>;
export type SideNavSize = NonNullable<ShellVariants["size"]>;
