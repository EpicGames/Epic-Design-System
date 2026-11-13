/* eslint-disable custom/prefer-logical-properties -- Preserve the legacy physical card layout and image corners; writing-mode conversion requires separate visual validation. */
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import { globalStyle, style } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { textClasses } from "../Text/Text.css";
import { headingSM } from "../Text/variant-styles/heading.css";

export const customContentContainer = style({
  maxWidth: "100%",
});

export const root = recipe({
  base: {
    display: "inline-block",
    position: "relative",
    borderRadius: themeVars.feedback.radius.object.lg,
    transitionProperty: "background-color",
    transitionDuration: themeVars.animation.hover.lg,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
  },
  variants: {
    variant: {
      ghost: {
        backgroundColor: themeVars.color.background.fill.transparent.default,
      },
      solid: {
        backgroundColor: themeVars.color.background.fill.faint,
        borderStyle: "solid",
        borderWidth: themeVars.size.borderWidth.ui.sm,
        borderColor: themeVars.color.border.faint,
      },
      outline: {
        backgroundColor: themeVars.color.background.fill.transparent.default,
        borderStyle: "solid",
        borderWidth: themeVars.size.borderWidth.ui.sm,
        borderColor: themeVars.color.border.subdued,
      },
    },
    loading: {
      false: {
        cursor: "pointer",
      },
      true: {
        borderStyle: "none",
      },
    },
  },
  compoundVariants: [
    {
      variants: {
        variant: "solid",
        loading: false,
      },
      style: {
        selectors: {
          [`&:hover:not(:active):not(:has(${customContentContainer}:hover))`]: {
            backgroundColor: themeVars.color.background.fill.subdued.default,
          },
        },
      },
    },
    {
      variants: {
        variant: "outline",
        loading: false,
      },
      style: {
        selectors: {
          [`&:hover:not(:active):not(:has(${customContentContainer}:hover))`]: {
            backgroundColor: themeVars.color.background.fill.faint,
          },
        },
      },
    },
  ],
});

export const eyebrow = style({
  marginBottom: themeVars.size.dimension[4],
});

export const clickOverlay = style([
  headingSM,
  textClasses.classNames.variants.color.primary,
  {
    textDecoration: "none",
    selectors: {
      "&:focus-visible": {
        outline: "none",
      },
      "&::before": {
        content: "",
        cursor: "inherit",
        display: "block",
        height: "100%",
        left: 0,
        position: "absolute",
        top: 0,
        width: "100%",
        zIndex: 0,
      },
      [`${root.classNames.variants.variant.solid} &:focus-visible::before, ${root.classNames.variants.variant.outline} &:focus-visible::before`]:
        {
          borderRadius: calc.subtract(
            themeVars.feedback.radius.object.lg,
            calc.multiply(themeVars.size.borderWidth.focus, 2)
          ),
          outlineStyle: "solid",
          outlineWidth: themeVars.size.borderWidth.focus,
          outlineColor: themeVars.color.border.focus.default,
          outlineOffset: calc.add(
            themeVars.size.borderWidth.focus,
            themeVars.size.dimension[2]
          ),
        },
    },
  },
]);

export const bottomContainer = style({
  selectors: {
    [`${root.classNames.variants.variant.solid} &, ${root.classNames.variants.variant.outline} &`]:
      {
        padding: themeVars.feedback.padding.md,
      },
    [`${root.classNames.variants.variant.ghost} &`]: {
      paddingTop: themeVars.feedback.padding.md,
    },
  },
});

export const imageContainer = recipe({
  base: {
    overflow: "hidden",
    borderTopLeftRadius: themeVars.feedback.radius.object.lg,
    borderTopRightRadius: themeVars.feedback.radius.object.lg,
    selectors: {
      [`${root.classNames.variants.variant.ghost}:has(${clickOverlay}:focus-visible) &`]:
        {
          outlineStyle: "solid",
          outlineWidth: themeVars.size.borderWidth.focus,
          outlineColor: themeVars.color.border.focus.default,
          outlineOffset: calc.add(
            themeVars.size.borderWidth.focus,
            themeVars.size.dimension[2]
          ),
        },
      [`${root.classNames.variants.variant.ghost} &`]: {
        borderBottomLeftRadius: themeVars.size.borderRadius[12],
        borderBottomRightRadius: themeVars.size.borderRadius[12],
      },
      [`${root.classNames.variants.loading.true} &`]: {
        backgroundColor: themeVars.color.background.fill.subtle.default,
      },
    },
  },
  variants: {
    imageMode: {
      single: {
        width: "100%",
      },
      multi: {
        width: calc.subtract(
          "100%",
          calc.multiply(themeVars.feedback.padding.md, 2)
        ),
        padding: themeVars.feedback.padding.md,
        transitionProperty: "background-color",
        transitionDuration: themeVars.animation.hover.lg,
        transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
        selectors: {
          [`${root.classNames.variants.variant.ghost} &`]: {
            backgroundColor: themeVars.color.background.fill.faint,
          },
          [`${root.classNames.variants.variant.ghost}:hover:not(:active):not(:has(${customContentContainer}:hover)) &`]:
            {
              backgroundColor: themeVars.color.background.fill.subdued.default,
            },
          [`${root.classNames.variants.variant.ghost} &`]: {
            borderRadius: themeVars.feedback.cardMultiImage.radius.object,
          },
        },
      },
    },
    aspectRatio: {
      "16:9": {
        aspectRatio: "16 / 9", // Without quotes we get px value for some reason (vanilla bug?)
      },
      "4:3": {
        aspectRatio: "4 / 3",
      },
      "1:1": {
        aspectRatio: "1 / 1",
      },
      "3:4": {
        aspectRatio: "3 / 4",
      },
    },
  },
});

globalStyle(`${imageContainer.classNames.variants.imageMode.single} img`, {
  objectFit: "cover",
  width: "100%",
  height: "100%",
  transitionProperty: "filter",
  transitionDuration: themeVars.animation.hover.lg,
  transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
});
globalStyle(
  `${root.classNames.variants.variant.ghost}:hover:not(:active):not(:has(${customContentContainer}:hover)) ${imageContainer.classNames.variants.imageMode.single} img`,
  {
    filter: "contrast(75%) saturate(95%) brightness(120%)",
  }
);
globalStyle(
  `${root.classNames.base}:has(${imageContainer.classNames.variants.imageMode.multi})`,
  {
    borderRadius: themeVars.feedback.cardMultiImage.radius.object,
  }
);

export type Variant = NonNullable<RecipeVariants<typeof root>>["variant"];
