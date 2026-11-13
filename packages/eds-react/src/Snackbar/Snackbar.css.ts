/* eslint-disable custom/prefer-logical-properties -- Position variants name physical viewport corners and pair with physical slide-in animations. */
import { keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";
import { resetStyles } from "../internal/0-baseStyles.css";
import { snackbarZIndex } from "../internal/consts";

const fadeOut = keyframes({
  "0%": { opacity: 1 },
  "100%": { opacity: 0 },
});

const fadeIn = keyframes({
  "0%": { opacity: 0 },
  "100%": { opacity: 1 },
});

export const shrink = keyframes({
  "100%": { height: 0 },
});

const slideInFromRight = keyframes({
  from: {
    transform: `translateX(calc((100% + ${themeVars.size.dimension.px[32]})))`,
  },
  to: { transform: "translateX(0)" },
});

const slideInFromLeft = keyframes({
  from: {
    transform: `translateX(calc((-100% + ${themeVars.size.dimension.px[32]})))`,
  },
  to: { transform: "translateX(0%)" },
});

export const viewport = recipe({
  base: [
    resetStyles,
    {
      listStyleType: "decimal",
      zIndex: snackbarZIndex,
      position: "fixed",
      pointerEvents: "none",
      maxWidth: 640,
      // Open a new stacking context so the viewport's z-index is compared at
      // the root level instead of inside the SnackbarProvider subtree. Without
      // this, a Modal overlay portaled to document.body (its own root stacking
      // context) paints above the snackbar viewport even though
      // snackbarZIndex > modalZIndex. With isolation: isolate the viewport
      // joins the same root-level comparison and renders above the overlay.
      isolation: "isolate",
    },
  ],
  variants: {
    position: {
      topLeft: {
        left: themeVars.size.dimension[32],
        top: themeVars.size.dimension[32],
      },
      topCenter: {
        left: "50%",
        transform: "translate(-50%)",
        top: calc.subtract(
          themeVars.size.dimension[32],
          themeVars.size.dimension[16]
        ),
      },
      topRight: {
        right: themeVars.size.dimension[32],
        top: themeVars.size.dimension[32],
      },
      bottomLeft: {
        left: themeVars.size.dimension[32],
        bottom: calc.subtract(
          themeVars.size.dimension[32],
          themeVars.size.dimension[16]
        ),
      },
      bottomCenter: {
        left: "50%",
        transform: "translate(-50%)",
        bottom: calc.subtract(
          themeVars.size.dimension[32],
          themeVars.size.dimension[16]
        ),
      },
      bottomRight: {
        right: themeVars.size.dimension[32],
        bottom: calc.subtract(
          themeVars.size.dimension[32],
          themeVars.size.dimension[16]
        ),
      },
    },
  },
});

export const root = style({
  listStyleType: "none",
  selectors: {
    "&[data-state='closed']": {
      animation: `${shrink} ${themeVars.animation.duration[625]} ${themeVars.animation.easing.easeOutQuart}`,
      animationDelay: themeVars.animation.duration[750],
    },
    [`&[data-state='open']:not(:first-child), ${viewport.classNames.variants.position.bottomCenter} &[data-state='open'], ${viewport.classNames.variants.position.topCenter} &[data-state='open']`]:
      {
        transition: `height ${themeVars.animation.duration[625]} ${themeVars.animation.easing.easeOutQuart}`,
      },
    [`${viewport.classNames.variants.position.bottomCenter} &, ${viewport.classNames.variants.position.topCenter} &`]:
      {
        justifyContent: "center",
        display: "flex",
      },
    [`${viewport.classNames.variants.position.topCenter} &`]: {
      alignItems: "flex-end",
    },
    [`${viewport.classNames.variants.position.bottomCenter} &`]: {
      alignItems: "flex-start",
    },
    [`${viewport.classNames.variants.position.bottomRight} &[data-state='open'], ${viewport.classNames.variants.position.topRight} &[data-state='open']`]:
      {
        animationDelay: themeVars.animation.duration[125],
        animation: `${slideInFromRight} ${themeVars.animation.duration[750]} ${themeVars.animation.easing.easeOutQuart}`,
      },
    [`${viewport.classNames.variants.position.bottomLeft} &[data-state='open'], ${viewport.classNames.variants.position.topLeft} &[data-state='open']`]:
      {
        animationDelay: themeVars.animation.duration[125],
        animation: `${slideInFromLeft} ${themeVars.animation.duration[750]} ${themeVars.animation.easing.easeOutQuart}`,
      },
    "&:focus-visible": {
      outline: "none",
    },
    // New snackbars should slide in from below older ones in top position also and it won't happen without this because of the order in DOM which can't be changed because of Radix.
    [`${viewport.classNames.variants.position.topLeft} &, ${viewport.classNames.variants.position.topRight} & ${viewport.classNames.variants.position.topCenter} &`]:
      {
        zIndex: 1,
      },
    [`${viewport.classNames.variants.position.topLeft} &:last-child, ${viewport.classNames.variants.position.topRight} &:last-child, ${viewport.classNames.variants.position.topCenter} &:last-child`]:
      {
        zIndex: 0,
      },
  },
});

export const innerContainer = recipe({
  base: {
    boxSizing: "border-box",
    pointerEvents: "auto",
    display: "flex",
    minWidth: 320,
    WebkitBackdropFilter: themeVars.effect.material.blur[75],
    backdropFilter: themeVars.effect.material.blur[75],
    backgroundColor: themeVars.color.material[300],
    borderRadius: themeVars.feedback.radius.object.lg,
    borderStyle: "solid",
    borderWidth: 1,
    opacity: 0,
    borderColor: themeVars.color.border.subdued,
    padding: themeVars.feedback.padding.common,
    boxShadow: themeVars.shadow.bottom.md,
    selectors: {
      [`${root}[data-state='closed'] &`]: {
        animation: `${fadeOut} ${themeVars.animation.duration[750]} ${themeVars.animation.easing.easeInOutQuad}`,
        animationFillMode: "forwards",
        pointerEvents: "none",
      },
      [`${root}[data-state='open'] &`]: {
        animation: `${fadeIn} ${themeVars.animation.duration[750]} ${themeVars.animation.easing.easeInOutQuad}`,
        animationFillMode: "forwards",
        animationDelay: themeVars.animation.duration[125],
      },
      [`${root}:focus-visible &::before`]: {
        content: "''",
        position: "absolute",
        inset: calc.negate(
          calc.add(themeVars.size.dimension[4], themeVars.size.dimension[2])
        ),
        borderStyle: "solid",
        borderColor: themeVars.color.border.focus.default,
        borderWidth: themeVars.size.borderWidth.focus,
        borderRadius: themeVars.feedback.radius.focus,
      },
    },
  },
  variants: {
    status: {
      neutral: {},
      success: {},
      warning: {},
      critical: {},
    },
  },
});

export const actionLink = style({
  textDecoration: "underline",
  lineHeight: themeVars.size.lineHeight[140],
  fontWeight: themeVars.font.weight.medium,
  paddingBlockStart: themeVars.feedback.padding.message,
  selectors: {
    // `Link` keeps a transparent underline at rest in an equally specific class, so
    // the winner would depend on CSS load order; the root ancestor out-specifies it.
    [`${root} &`]: {
      textDecorationLine: "underline",
      textDecorationColor: "currentColor",
    },
    [`&:focus-visible`]: {
      textDecoration: "underline",
    },
  },
});

export const buttonContainer = style({
  height: themeVars.feedback.icon.xl,
  width: themeVars.feedback.icon.xl,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export type StatusVariants = NonNullable<
  RecipeVariants<typeof innerContainer>
>["status"];
export type ViewportVariants = NonNullable<RecipeVariants<typeof viewport>>;
