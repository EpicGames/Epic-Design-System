import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { modalZIndex } from "../internal/consts";

export const containerClasses = recipe({
  base: {
    height: "var(--visual-viewport-height)",
    justifyContent: "center",
    alignItems: "center",
    width: "100vw",
    display: "flex",
    position: "fixed",
    inset: 0,
    zIndex: modalZIndex,
  },
  variants: {
    position: {
      center: {
        justifyContent: "center",
      },
      side: {
        justifyContent: "flex-end",
      },
    },
    width: {
      800: {},
      640: {},
      480: {},
      320: {},
      240: {},
    },
    fullWidthButtons: {
      true: {},
      false: {},
    },
    noOverlay: {
      false: {
        background: themeVars.color.background.backdrop.primary,
      },
      true: {
        pointerEvents: "none",
      },
    },
  },
});

export const modal = style({
  maxHeight: calc("100%")
    .subtract(calc(themeVars.size.dimension[16]).multiply(2))
    .toString(),
  selectors: {
    [`${containerClasses.classNames.variants.position.side}.${containerClasses.classNames.variants.noOverlay.true} &`]:
      {
        insetInlineEnd: themeVars.size.dimension[16],
      },
    [`${containerClasses.classNames.variants.position.side} &`]: {
      height: "100%",
      position: "fixed",
    },
  },
});

export const modalContent = recipe({
  base: {
    display: "flex",
    flexDirection: "column",
    outline: "none",
    boxSizing: "border-box",
    borderStyle: "solid",
    borderWidth: themeVars.size.borderWidth[1],
    borderColor: themeVars.color.border.subtle,
    backgroundColor: themeVars.color.background.elevated.medium,
    borderRadius: themeVars.feedback.modal.radius,
    boxShadow: themeVars.shadow.bottom.md,
    overflow: "hidden",
    maxHeight: calc("100vh")
      .subtract(calc(themeVars.size.dimension[16]).multiply(2))
      .toString(),
    selectors: {
      [`${containerClasses.classNames.variants.width[800]} &`]: {
        width: "800px",
      },
      [`${containerClasses.classNames.variants.width[640]} &`]: {
        width: "640px",
      },
      [`${containerClasses.classNames.variants.width[480]} &`]: {
        width: "480px",
      },
      [`${containerClasses.classNames.variants.width[320]} &`]: {
        width: "320px",
      },
      [`${containerClasses.classNames.variants.width[240]} &`]: {
        width: "240px",
      },
      [`${containerClasses.classNames.variants.position.side} &`]: {
        height: "100%",
        marginInlineEnd: themeVars.size.dimension[16],
      },
      [`${containerClasses.classNames.variants.noOverlay.true} &`]: {
        pointerEvents: "all",
      },
    },
  },
  variants: {
    scrollable: {
      true: {},
      false: {},
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof containerClasses>>;
