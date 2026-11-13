import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { calc } from "@vanilla-extract/css-utils";
import {
  type ComplexStyleRule,
  style,
  globalStyle,
} from "@vanilla-extract/css";
import tokens from "@epicgames/eds-tokens";
import { themeVars } from "../theme";
import { baseStyles, resetStyles } from "../internal/0-baseStyles.css";
import { uiMD } from "../Text/variant-styles/ui.css";
import { baseButtonClasses } from "../base/Button/1-Button.css";

export const root = style({
  textAlign: "start",
  colorScheme: "dark",
  selectors: {
    "&[data-readonly='true']": {
      opacity: themeVars.opacity.readOnly,
    },
    "&[data-disabled='true']": {
      opacity: themeVars.opacity.disabled,
    },
  },
});

// Don't apply a duplicate opacity if this is a disabled end adornment inside a disabled component (in that case the parent already sets the opacity).
globalStyle(
  `${root}[data-disabled='true'] ${baseButtonClasses.classNames.base}:disabled, ${root}[data-disabled='true'] ${baseButtonClasses.classNames.base}[aria-disabled='true']`,
  { opacity: "unset", color: themeVars.color.foreground.primary }
);

export const prefix = style({
  whiteSpace: "nowrap",
});

const adornmentStyle: ComplexStyleRule = {
  flexShrink: 0,
  display: "flex",
  // Always disable pointer events on the container so clicks pass through to the input.
  pointerEvents: "none",
  selectors: {
    // Disable hover and click for disabled TextField's adornment buttons.
    "input:disabled ~ &": {
      pointerEvents: "none",
    },
  },
};
// Separate classes with same styles
export const startAdornment = style(adornmentStyle);
export const endAdornment = style(adornmentStyle);

// Enable pointer events for interactive children to override the container's pointer-events: none.
globalStyle(
  `${startAdornment} button, ${startAdornment} a, ${endAdornment} button, ${endAdornment} a`,
  { pointerEvents: "auto" }
);

export const field = recipe({
  base: [
    resetStyles,
    {
      position: "relative",
      display: "flex",
      boxSizing: "border-box",
      alignItems: "center",
      borderStyle: "solid",
      borderWidth: themeVars.size.borderWidth.ui.sm,
      borderColor: themeVars.color.border.strong.default,
      cursor: "text",
      backgroundColor: themeVars.color.background.fill.input,
      transitionProperty: "border-color",
      transitionDuration: themeVars.animation.hover.sm,
      transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
      selectors: {
        "&:has(:is(input, textarea):focus-visible)": {
          outline: `${themeVars.size.borderWidth.focus} solid ${themeVars.color.border.focus.default}`,
          outlineOffset: themeVars.size.dimension[2],
        },
        "&:has(:is(input, textarea):disabled)": {
          color: themeVars.color.foreground.disabled.default,
          borderColor: themeVars.color.border.strong.default,
          backgroundColor: themeVars.color.background.fill.input,
          cursor: "not-allowed",
        },
        "&[aria-invalid='true']": {
          borderColor: themeVars.color.border.critical.default,
        },
        "&[aria-invalid='true']:hover": {
          borderColor: themeVars.color.border.critical.hover,
        },
        [`&:has(:is(input, textarea):focus-visible), ${root}[data-focus-within='true'] &`]:
          {
            outline: `${themeVars.size.borderWidth.focus} solid ${themeVars.color.border.focus.default}`,
            outlineOffset: themeVars.size.dimension[2],
          },
        [`${root}[data-disabled='true'] &`]: {
          color: themeVars.color.foreground.disabled.default,
          borderColor: themeVars.color.border.strong.default,
          backgroundColor: themeVars.color.background.fill.input,
          cursor: "not-allowed",
        },
      },
    },
  ],
  compoundVariants: [
    // If heights are changed, update also ComboBoxButton touch target width
    {
      variants: {
        floatingLabel: true,
        size: "lg",
      },
      style: {
        borderRadius: themeVars.input.radius.object["2xl"],
        selectors: {
          [`&:has(${startAdornment}), &:has(${prefix})`]: {
            paddingInlineStart: themeVars.input.paddingStartEnd.floating["2xl"],
          },
          [`&:has(${endAdornment})`]: {
            paddingInlineEnd: themeVars.input.paddingStartEnd.floating["2xl"],
          },
          "&:has(input)": {
            height: themeVars.input.area.floating["2xl"],
          },
        },
      },
    },
    {
      variants: {
        floatingLabel: true,
        size: "md",
      },
      style: {
        borderRadius: themeVars.input.radius.object.xl,
        selectors: {
          [`&:has(${startAdornment}), &:has(${prefix})`]: {
            paddingInlineStart: themeVars.input.paddingStartEnd.floating.xl,
          },
          [`&:has(${endAdornment})`]: {
            paddingInlineEnd: themeVars.input.paddingStartEnd.floating.xl,
          },
          "&:has(input)": {
            height: themeVars.input.area.floating.xl,
          },
        },
      },
    },
    {
      variants: {
        floatingLabel: true,
        size: "sm",
      },
      style: {
        borderRadius: themeVars.input.radius.object.lg,
        selectors: {
          [`&:has(${startAdornment}), &:has(${prefix})`]: {
            paddingInlineStart: themeVars.input.paddingStartEnd.floating.lg,
          },
          [`&:has(${endAdornment})`]: {
            paddingInlineEnd: themeVars.input.paddingStartEnd.floating.lg,
          },
          "&:has(input)": {
            height: themeVars.input.area.floating.lg,
          },
        },
      },
    },
    {
      variants: {
        floatingLabel: false,
        size: "lg",
      },
      style: {
        borderRadius: themeVars.input.radius.object.lg,
        selectors: {
          "&:has(input)": {
            height: themeVars.input.area.standard.lg,
          },
          [`&:has(${startAdornment}), &:has(${prefix})`]: {
            paddingInlineStart: themeVars.input.paddingStartEnd.standard.lg,
          },
          [`&:has(${endAdornment})`]: {
            paddingInlineEnd: themeVars.input.paddingStartEnd.standard.lg,
          },
        },
      },
    },
    {
      variants: {
        floatingLabel: false,
        size: "md",
      },
      style: {
        borderRadius: themeVars.input.radius.object.md,
        selectors: {
          "&:has(input)": {
            height: themeVars.input.area.standard.md,
          },
          [`&:has(${startAdornment}), &:has(${prefix})`]: {
            paddingInlineStart: themeVars.input.paddingStartEnd.standard.md,
          },
          [`&:has(${endAdornment})`]: {
            paddingInlineEnd: themeVars.input.paddingStartEnd.standard.md,
          },
        },
      },
    },
    {
      variants: {
        floatingLabel: false,
        size: "sm",
      },
      style: {
        borderRadius: themeVars.input.radius.object.sm,
        selectors: {
          "&:has(input)": {
            height: themeVars.input.area.standard.sm,
          },
          [`&:has(${startAdornment}), &:has(${prefix})`]: {
            paddingInlineStart: themeVars.input.paddingStartEnd.standard.sm,
          },
          [`&:has(${endAdornment})`]: {
            paddingInlineEnd: themeVars.input.paddingStartEnd.standard.sm,
          },
        },
      },
    },
  ],
  defaultVariants: {
    floatingLabel: false,
  },
  variants: {
    size: {
      lg: {},
      md: {},
      sm: {},
    },
    floatingLabel: {
      true: {},
      false: {},
    },
    readOnly: {
      true: {},
      false: {
        selectors: {
          [`&:not(:has(:is(input, textarea):disabled)):not([aria-invalid='true']):not(:has(:is(input, textarea):focus-visible)):not([data-focus-within='true']):hover`]:
            {
              borderColor: themeVars.color.border.strong.hover,
            },
        },
      },
    },
  },
});

export const input = recipe({
  base: [
    baseStyles,
    resetStyles,
    uiMD,
    {
      color: themeVars.color.foreground.primary,
      height: "100%",
      width: "100%",
      selectors: {
        "&:not(:disabled)": {
          textOverflow: "ellipsis",
        },
        "&:autofill": {
          backgroundColor: `${themeVars.color.palette.blue[500]}!important`,
          opacity: 0.85,
        },
        [`${field.classNames.variants.size.lg} &:autofill`]: {
          borderRadius: calc.subtract(
            themeVars.input.radius.object.lg,
            themeVars.size.borderWidth.ui.sm
          ),
        },
        [`${field.classNames.variants.size.md} &:autofill`]: {
          borderRadius: calc.subtract(
            themeVars.input.radius.object.md,
            themeVars.size.borderWidth.ui.sm
          ),
        },
        [`${field.classNames.variants.size.sm} &:autofill`]: {
          borderRadius: calc.subtract(
            themeVars.input.radius.object.sm,
            themeVars.size.borderWidth.ui.sm
          ),
        },
        [`${field.classNames.base}:has(${startAdornment}) &:autofill`]: {
          borderStartStartRadius: 0,
          borderEndStartRadius: 0,
        },
        [`${field.classNames.base}:has(${endAdornment}) &:autofill`]: {
          borderStartEndRadius: 0,
          borderEndEndRadius: 0,
        },
        "&::placeholder": {
          color: themeVars.color.foreground.secondary,
        },
        "&:is(textarea)": {
          boxSizing: "content-box",
          height: "auto",
          resize: "vertical",
          minHeight: `calc(${themeVars.size.font[14]} * ${parseInt(tokens.size.lineHeight[140]) / 100} * 6)`,
        },
        "&:disabled": {
          cursor: "not-allowed",
          color: themeVars.color.foreground.disabled.default,
        },
        [`${prefix} ~ &&`]: {
          paddingInlineStart: themeVars.size.dimension[4], // same value for both modes and all sizes
        },
        [`${field.classNames.base}:has(${endAdornment}) &`]: {
          paddingInlineEnd: themeVars.input.gap.horizontal.standard.lg, // same value for all sizes for now
        },
        "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
          // @ts-ignore
          "-webkit-appearance": "none",
          margin: 0,
        },
        "&[type=number]": {
          "-moz-appearance": "textfield",
        },
      },
    },
  ],
  defaultVariants: {
    floatingLabel: false,
  },
  compoundVariants: [
    {
      variants: {
        floatingLabel: false,
        size: "lg",
      },
      style: {
        selectors: {
          [`${field.classNames.base}:has(${startAdornment}) &`]: {
            paddingInlineStart: themeVars.input.gap.horizontal.standard.lg,
          },
        },
      },
    },
    {
      variants: {
        floatingLabel: false,
        size: "md",
      },
      style: {
        selectors: {
          [`${field.classNames.base}:has(${startAdornment}) &`]: {
            paddingInlineStart: themeVars.input.gap.horizontal.standard.md,
          },
        },
      },
    },
    {
      variants: {
        floatingLabel: false,
        size: "sm",
      },
      style: {
        selectors: {
          [`${field.classNames.base}:has(${startAdornment}) &`]: {
            paddingInlineStart: themeVars.input.gap.horizontal.standard.sm,
          },
        },
      },
    },
    {
      variants: {
        floatingLabel: true,
        size: "lg",
      },
      style: {
        selectors: {
          [`${field.classNames.base}:has(${startAdornment}) &`]: {
            paddingInlineStart: themeVars.input.paddingStartEnd.floating["2xl"],
          },
        },
      },
    },
    {
      variants: {
        floatingLabel: true,
        size: "md",
      },
      style: {
        selectors: {
          [`${field.classNames.base}:has(${startAdornment}) &`]: {
            paddingInlineStart: themeVars.input.paddingStartEnd.floating.xl,
          },
        },
      },
    },
    {
      variants: {
        floatingLabel: true,
        size: "sm",
      },
      style: {
        selectors: {
          [`${field.classNames.base}:has(${startAdornment}) &`]: {
            paddingInlineStart: themeVars.input.paddingStartEnd.floating.lg,
          },
        },
      },
    },
  ],
  variants: {
    floatingLabel: {
      true: {},
      false: {},
    },
    size: {
      lg: {
        selectors: {
          "&&": {
            paddingInline: themeVars.input.paddingStartEnd.standard.lg,
          },
          "&:is(textarea)": {
            paddingBlock: themeVars.input.paddingTopBottom.lg,
          },
        },
      },
      md: {
        selectors: {
          "&&": {
            paddingInline: themeVars.input.paddingStartEnd.standard.md,
          },
          "&:is(textarea)": {
            paddingBlock: themeVars.input.paddingTopBottom.md,
          },
        },
      },
      sm: {
        selectors: {
          "&&": {
            paddingInline: themeVars.input.paddingStartEnd.standard.sm,
          },
          "&:is(textarea)": {
            paddingBlock: themeVars.input.paddingTopBottom.sm,
          },
        },
      },
    },
  },
});

export const mask = style({
  position: "absolute",
  pointerEvents: "none",
  outlineColor: "transparent",
  height: "100%",
  display: "flex",
  alignItems: "center",
  color: themeVars.color.foreground.secondary,
  whiteSpace: "pre", // Don't collapse space characters
  selectors: {
    "&:has(~ :is(input, textarea):placeholder-shown)": {
      display: "none",
    },
  },
});

export const minusPlusContainer = recipe({
  base: {
    marginInlineEnd: themeVars.size.dimension[6], // same for both modes and all sizes
  },
  variants: {
    readOnly: {
      true: {
        pointerEvents: "none",
      },
      false: {},
    },
  },
});

export const textAndLabelContainer = style({
  width: "100%",
});

export const textContainer = style({
  position: "relative",
});

export const floatingLabel = recipe({
  base: {
    pointerEvents: "none",
  },
  variants: {
    position: {
      top: {},
      center: {
        position: "absolute",
      },
    },
    size: {
      lg: {
        paddingInline: themeVars.input.paddingStartEnd.standard.lg,
      },
      md: {
        paddingInline: themeVars.input.paddingStartEnd.standard.md,
      },
      sm: {
        paddingInline: themeVars.input.paddingStartEnd.standard.sm,
      },
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof input>>;

export type FloatingLabelVariants = NonNullable<
  RecipeVariants<typeof floatingLabel>
>;
