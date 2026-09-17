import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import { themeVars } from "../theme";
import * as paragraphClasses from "../Text/variant-styles/paragraph.css";

export const avatar = style({
  position: "relative",
  overflow: "hidden",
  display: "grid",
  placeItems: "center",
  boxSizing: "border-box",
});

export const interactive = style({
  background: "inherit",
  border: "none",
  outline: "none",
  cursor: "pointer",
  textDecoration: "none",
});

export const avatarWrapper = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    maxWidth: "fit-content",
    position: "relative",
  },
  variants: {
    size: {
      "2xl": {},
      xl: {},
      lg: {
        "@media": {
          "(pointer: coarse)": {
            selectors: {
              "&::after": {
                content: "",
                position: "absolute",
                inset: `${calc.negate(themeVars.size.dimension[4])} 0`,
              },
            },
          },
        },
      },
      md: {
        "@media": {
          "(pointer: coarse)": {
            selectors: {
              "&::after": {
                content: "",
                position: "absolute",
                inset: `${calc.negate(themeVars.size.dimension[8])} 0`,
              },
            },
          },
        },
      },
      sm: {
        "@media": {
          "(pointer: coarse)": {
            selectors: {
              "&::after": {
                content: "",
                position: "absolute",
                inset: `${calc.negate(themeVars.size.dimension[12])} 0`,
              },
            },
          },
        },
      },
    },
    disabled: {
      false: {
        selectors: {
          [`&.${interactive}:focus-visible`]: {
            outline: "none",
          },
          [`&.${interactive}:hover`]: {
            cursor: "pointer",
          },
        },
      },
      true: {
        opacity: themeVars.opacity.disabled,
        cursor: "not-allowed",
      },
    },
  },
});

const noOverlayOnHover = {
  selectors: {
    [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:hover:not(:active) &::after`]:
      {
        content: "none",
      },
  },
};

export const image = style({
  width: "100%",
  height: "100%",
  position: "absolute",
  objectFit: "cover",
  color: "transparent",
  selectors: {
    [`${avatarWrapper.classNames.variants.disabled.true}.${interactive}:hover &`]:
      {
        cursor: "not-allowed",
      },
  },
});

export const avatarContainer = style({
  display: "grid",
  placeItems: "end",
  selectors: {
    [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:focus-visible &`]:
      {
        borderRadius: themeVars.size.borderRadius.full,
        outlineOffset: calc.subtract(
          themeVars.size.dimension[4],
          themeVars.size.borderWidth.focus
        ),
        outlineColor: themeVars.color.border.focus.default,
        outlineWidth: themeVars.size.borderWidth.focus,
        outlineStyle: "solid",
      },
  },
});

export const hidden = style({
  display: "none",
});

export const avatarClasses = recipe({
  base: {
    borderRadius: themeVars.size.borderRadius.full,
    color: themeVars.color.foreground.primary,
    background: themeVars.color.background.fill.subtle.default, // to have a default background for color undefined (when having an image)
    textAlign: "center",
    position: "relative",
    display: "grid",
    gridArea: "stack",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    selectors: {
      [`${avatarWrapper.classNames.variants.disabled.true}:hover &`]: {
        cursor: "not-allowed",
      },
      [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:hover:not(:active) &::after`]:
        {
          content: "",
          position: "absolute",
          background: themeVars.color.background.fill.subtle.hover,
          zIndex: -1, // the label should not be affected by the overlay
        },
    },
  },
  variants: {
    size: {
      "2xl": [
        paragraphClasses.paragraphXL,
        {
          width: themeVars.identity.thumbnail["2xl"],
          height: themeVars.identity.thumbnail["2xl"],
          selectors: {
            [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:hover:not(:active) &::after`]:
              {
                width: themeVars.identity.thumbnail["2xl"],
                height: themeVars.identity.thumbnail["2xl"],
              },
          },
        },
      ],
      xl: [
        paragraphClasses.paragraphLG,
        {
          width: themeVars.identity.thumbnail.xl,
          height: themeVars.identity.thumbnail.xl,
          selectors: {
            [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:hover:not(:active) &::after`]:
              {
                width: themeVars.identity.thumbnail.xl,
                height: themeVars.identity.thumbnail.xl,
              },
          },
        },
      ],
      lg: [
        paragraphClasses.paragraphMD,
        {
          width: themeVars.identity.thumbnail.lg,
          height: themeVars.identity.thumbnail.lg,
          selectors: {
            [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:hover:not(:active) &::after`]:
              {
                width: themeVars.identity.thumbnail.lg,
                height: themeVars.identity.thumbnail.lg,
              },
          },
        },
      ],
      md: [
        paragraphClasses.paragraphSM,
        {
          width: themeVars.identity.thumbnail.md,
          height: themeVars.identity.thumbnail.md,
          selectors: {
            [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:hover:not(:active) &::after`]:
              {
                width: themeVars.identity.thumbnail.md,
                height: themeVars.identity.thumbnail.md,
              },
          },
        },
      ],
      sm: [
        paragraphClasses.paragraphXS,
        {
          width: themeVars.identity.thumbnail.sm,
          height: themeVars.identity.thumbnail.sm,
          selectors: {
            [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:hover:not(:active) &::after`]:
              {
                width: themeVars.identity.thumbnail.sm,
                height: themeVars.identity.thumbnail.sm,
              },
          },
        },
      ],
    },
    color: {
      gray: {
        background: themeVars.color.background.fill.subtle.default,
        color: themeVars.color.foreground.primary,
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:hover:not(:active) &`]:
            {
              background: themeVars.color.background.fill.subtle.hover,
            },
        },
      },
      red: {
        background: themeVars.gradient.red,
        color: themeVars.color.palette.red[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.red,
            },
        },
      },
      pink: {
        background: themeVars.gradient.pink,
        color: themeVars.color.palette.pink[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.pink,
            },
        },
      },
      purple: {
        background: themeVars.gradient.purple,
        color: themeVars.color.palette.purple[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.purple,
            },
        },
      },
      indigo: {
        background: themeVars.gradient.indigo,
        color: themeVars.color.palette.indigo[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.indigo,
            },
        },
      },
      blue: {
        background: themeVars.gradient.blue,
        color: themeVars.color.palette.blue[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.blue,
            },
        },
      },
      cyan: {
        background: themeVars.gradient.cyan,
        color: themeVars.color.palette.cyan[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.cyan,
            },
        },
      },
      green: {
        background: themeVars.gradient.green,
        color: themeVars.color.palette.green[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.green,
            },
        },
      },
      lime: {
        background: themeVars.gradient.lime,
        color: themeVars.color.palette.lime[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.lime,
            },
        },
      },
      yellow: {
        background: themeVars.gradient.yellow,
        color: themeVars.color.palette.yellow[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.yellow,
            },
        },
      },
      amber: {
        background: themeVars.gradient.amber,
        color: themeVars.color.palette.amber[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.amber,
            },
        },
      },
      orange: {
        background: themeVars.gradient.orange,
        color: themeVars.color.palette.orange[100],
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:active &`]:
            {
              background: themeVars.gradient.orange,
            },
        },
      },
    },
    initial: {
      true: {
        textTransform: "uppercase",
        letterSpacing: 0,
        fontWeight: themeVars.font.weight.medium,
        lineHeight: themeVars.size.lineHeight[120],
      },
      false: {},
    },
    image: {
      true: {
        selectors: {
          [`${avatarWrapper.classNames.variants.disabled.false}.${interactive}:hover:not(:active) &::after`]:
            {
              // reverting the z-index to 0 to have the overlay on top of the image
              zIndex: "0",
            },
        },
      },
      false: {},
    },
    badge: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    { variants: { size: "2xl", color: "gray" }, style: noOverlayOnHover },
    { variants: { size: "xl", color: "gray" }, style: noOverlayOnHover },
    { variants: { size: "lg", color: "gray" }, style: noOverlayOnHover },
    { variants: { size: "md", color: "gray" }, style: noOverlayOnHover },
    { variants: { size: "sm", color: "gray" }, style: noOverlayOnHover },
    {
      variants: {
        size: "2xl",
        badge: true,
      },
      style: {
        clipPath: themeVars.identity.thumbMask["2xl"],
      },
    },
    {
      variants: {
        size: "xl",
        badge: true,
      },
      style: {
        clipPath: themeVars.identity.thumbMask.xl,
      },
    },
    {
      variants: {
        size: "lg",
        badge: true,
      },
      style: {
        clipPath: themeVars.identity.thumbMask.lg,
      },
    },
    {
      variants: {
        size: "md",
        badge: true,
      },
      style: {
        clipPath: themeVars.identity.thumbMask.md,
      },
    },
    {
      variants: {
        size: "sm",
        badge: true,
      },
      style: {
        clipPath: themeVars.identity.thumbMask.sm,
      },
    },
    {
      variants: {
        size: "2xl",
        initial: true,
      },
      style: {
        fontSize: themeVars.identity.initial["2xl"],
      },
    },
    {
      variants: {
        size: "xl",
        initial: true,
      },
      style: {
        fontSize: themeVars.identity.initial.xl,
      },
    },
    {
      variants: {
        size: "lg",
        initial: true,
      },
      style: {
        fontSize: themeVars.identity.initial.lg,
      },
    },
    {
      variants: {
        size: "md",
        initial: true,
      },
      style: {
        fontSize: themeVars.identity.initial.md,
      },
    },
    {
      variants: {
        size: "sm",
        initial: true,
      },
      style: {
        fontSize: themeVars.identity.initial.sm,
      },
    },
  ],
});

export const avatarLabelClasses = recipe({
  variants: {
    size: {
      "2xl": {
        paddingInlineStart: themeVars.identity.gap["2xl"],
      },
      xl: {
        paddingInlineStart: themeVars.identity.gap.xl,
      },
      lg: {
        paddingInlineStart: themeVars.identity.gap.lg,
      },
      md: {
        paddingInlineStart: themeVars.identity.gap.md,
      },
      sm: {
        paddingInlineStart: themeVars.identity.gap.sm,
      },
    },
    disabled: {
      true: { color: themeVars.color.foreground.disabled.default },
      false: {},
    },
  },
});

export const avatarIconClasses = recipe({
  variants: {
    size: {
      "2xl": {
        width: themeVars.identity.icon["2xl"],
        height: themeVars.identity.icon["2xl"],
      },
      xl: {
        width: themeVars.identity.icon.xl,
        height: themeVars.identity.icon.xl,
      },
      lg: {
        width: themeVars.identity.icon.lg,
        height: themeVars.identity.icon.lg,
      },
      md: {
        width: themeVars.identity.icon.md,
        height: themeVars.identity.icon.md,
      },
      sm: {
        width: themeVars.identity.icon.sm,
        height: themeVars.identity.icon.sm,
      },
    },
  },
});

type Variants = NonNullable<RecipeVariants<typeof avatarClasses>>;
export type AvatarVariantSize = NonNullable<Variants["size"]>;
export type AvatarVariantColor = NonNullable<Variants["color"]>;
