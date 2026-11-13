import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { uiMD } from "../Text/variant-styles/ui.css";

export const root = recipe({
  variants: {
    readOnly: {
      true: {
        opacity: themeVars.opacity.loading,
      },
    },
    disabled: {
      true: {
        opacity: themeVars.opacity.disabled,
      },
    },
  },
});

export const input = style({
  display: "flex",
  alignItems: "center",
  cursor: "text",
  overflow: "hidden",
  width: "100%",
});

export const inputContainer = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    position: "relative",
    boxSizing: "border-box",
    borderStyle: "solid",
    borderWidth: themeVars.size.borderWidth.ui.sm,
    borderColor: themeVars.color.border.strong.default,
    backgroundColor: themeVars.color.background.fill.input,
    transitionProperty: "border-color",
    transitionDuration: themeVars.animation.hover.sm,
    transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
    selectors: {
      [`&:has(${input}[data-focus-within])`]: {
        outlineStyle: "solid",
        outlineWidth: themeVars.size.borderWidth.focus,
        outlineOffset: themeVars.size.dimension[2],
        outlineColor: themeVars.color.border.focus.default,
      },
    },
  },
  variants: {
    base: {
      true: {
        selectors: {
          "&:hover": {
            borderColor: themeVars.color.border.strong.hover,
          },
        },
      },
    },
    size: {
      sm: {
        height: themeVars.input.area.standard.sm,
        paddingInline: themeVars.input.paddingStartEnd.standard.sm,
        borderRadius: themeVars.input.radius.object.sm,
      },
      md: {
        height: themeVars.input.area.standard.md,
        paddingInline: themeVars.input.paddingStartEnd.standard.md,
        borderRadius: themeVars.input.radius.object.md,
      },
      lg: {
        height: themeVars.input.area.standard.lg,
        paddingInline: themeVars.input.paddingStartEnd.standard.lg,
        borderRadius: themeVars.input.radius.object.lg,
      },
    },
    error: {
      true: {
        borderColor: themeVars.color.border.critical.default,
        selectors: {
          "&:hover": {
            borderColor: themeVars.color.border.critical.hover,
          },
        },
      },
    },
    disabled: {
      true: {
        cursor: "not-allowed",
      },
    },
  },
});

export const inputSegment = recipe({
  base: [
    uiMD,
    {
      display: "inline-block",
      fontVariantNumeric: "tabular-nums",
      color: themeVars.color.foreground.secondary,
      selectors: {
        '&[data-type="literal"]': {
          width: themeVars.size.dimension[6],
          textAlign: "center",
        },
        '&[data-type="dayPeriod"]:not([data-placeholder])': {
          textTransform: "uppercase",
        },
        "&&[data-focused]": {
          color: themeVars.color.foreground.inverse,
          caretColor: "transparent",
          backgroundColor:
            themeVars.color.background.fill.accent.primary.default,
          borderRadius: themeVars.size.borderRadius[2],
          outline: "none",
        },
      },
    },
  ],
  variants: {
    base: {
      true: {
        selectors: {
          "&:not([data-placeholder])": {
            color: themeVars.color.foreground.primary,
          },
        },
      },
    },
    readOnly: {
      true: {
        color: themeVars.color.foreground.primary,
        selectors: {
          "&&[data-focused]": {
            color: themeVars.color.foreground.primary,
            backgroundColor: "#5B769D", // No token
          },
        },
      },
    },
    empty: {
      true: {
        selectors: {
          "&[data-type='literal']": {
            width: 0,
          },
        },
      },
    },
    comma: {
      true: {
        selectors: {
          "&[data-type='literal']": {
            textAlign: "center",
            width: themeVars.size.dimension[4],
          },
        },
      },
    },
    disabled: {
      true: {
        color: themeVars.color.foreground.disabled.default,
      },
    },
    spacer: {
      true: {
        selectors: {
          '&[data-type="literal"]': {
            textAlign: "start",
            width: themeVars.input.gap.horizontal.standard.lg,
          },
        },
      },
    },
  },
});

export type SizeVariant = NonNullable<
  RecipeVariants<typeof inputContainer>
>["size"];
