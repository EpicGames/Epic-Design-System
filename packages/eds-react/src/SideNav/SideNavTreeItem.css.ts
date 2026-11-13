import { style, styleVariants } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";
import {
  treeIndentVar,
  chevronSpacer,
  interactiveItemBase,
  selectedVariants,
} from "./primitives.css";

export { chevronSpacer as chevronWrapper };

export const treeItemContainer = style({
  listStyle: "none",
  margin: 0,
  padding: 0,
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: themeVars.size.dimension[4],
});

export const treeItemTrigger = recipe({
  base: [interactiveItemBase, { width: "100%" }],

  variants: {
    selected: selectedVariants,
    depth: {
      0: {
        paddingInlineStart: themeVars.size.dimension[16],
      },
      1: {
        paddingInlineStart: themeVars.size.dimension[32],
      },
      2: {
        paddingInlineStart: themeVars.size.dimension[56],
      },
    },
  },
});

const chevronIconBase = style({
  color: themeVars.color.foreground.secondary,

  selectors: {
    [`${treeItemTrigger.classNames.variants.selected.true} &`]: {
      color: themeVars.color.foreground.primary,
    },
    [`${treeItemTrigger.classNames.base}[aria-disabled='true'] &`]: {
      color: themeVars.color.foreground.disabled.default,
    },
  },
});

export const chevronIcon = styleVariants({
  true: [chevronIconBase, { transform: "rotate(90deg)" }],
  false: [chevronIconBase, { transform: "rotate(0deg)" }],
});

export const treeItemIconWrapper = style({
  width: themeVars.navigation.icon.md,
  height: themeVars.navigation.icon.md,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  color: themeVars.color.foreground.secondary,

  selectors: {
    [`${treeItemTrigger.classNames.variants.selected.true} &`]: {
      color: themeVars.color.foreground.primary,
    },
    [`${treeItemTrigger.classNames.base}[aria-disabled='true'] &`]: {
      color: themeVars.color.foreground.disabled.default,
    },
  },
});

const treeItemContentBase = style({
  display: "flex",
  flexDirection: "column",
});

export const treeItemContent = styleVariants(
  {
    1: themeVars.size.dimension[32],
    2: themeVars.size.dimension[56],
    3: themeVars.size.dimension[56],
  },
  indentValue => [
    treeItemContentBase,
    { vars: { [treeIndentVar]: indentValue } },
  ]
);
