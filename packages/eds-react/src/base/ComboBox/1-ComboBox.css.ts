import type { RecipeVariants } from "@vanilla-extract/recipes";
import { recipe } from "@vanilla-extract/recipes";
import { globalStyle, style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";
import {
  baseStyles,
  resetStyles,
  spacingResetStyles,
} from "../../internal/0-baseStyles.css";
import { textClasses } from "../../Text/Text.css";
import { uiMD } from "../../Text/variant-styles/ui.css";
import { themeVars } from "../../theme";
import { menuItemContent, selectedIcon } from "../../Menu/Menu.css";
import * as chipStyles from "../../Chip/Chip.css";
import { root as chipGroupClass } from "../../ChipGroup/ChipGroup.css";
import { stackClasses } from "../../Stack/Stack.css";
import * as baseFieldStyles from "../../internal/BaseField/BaseField.css";

const { opacity, input, size, color } = themeVars;

// The popup wrapper's layout. A column lets the max-height floating-ui sets on
// this wrapper shrink the list, even past a height the consumer gives it
// through `menuProps.style`, so the list scrolls rather than being cut off.
export const popup = style({ flexDirection: "column" });

// The listbox fills the popup wrapper, which carries the consumer's sizing.
export const listbox = style({ flexGrow: 1 });

export const singleLine = style({});

export const root = recipe({
  base: {
    textAlign: "start",
    selectors: {
      "&[data-disabled='true']": {
        opacity: opacity.disabled,
        cursor: "not-allowed",
      },
      "&[data-readonly='true']": {
        opacity: opacity.readOnly,
      },
    },
  },
  variants: {
    inline: {
      true: {
        selectors: {
          "&&": {
            flexDirection: "row",
            alignItems: "center",
            gap: input.gap.horizontal.standard.md,
          },
          // When inline is combined with subgrid, use grid layout instead of flex
          [`${baseFieldStyles.subgrid}&&`]: {
            gridTemplateColumns: "auto 1fr",
            gridRow: 1,
          },
        },
      },
      false: {},
    },
  },
});

export const label = style({
  flexShrink: 0,
  selectors: {
    [`${root.classNames.variants.inline.true} &`]: {
      alignSelf: "center",
    },
  },
});

export const selectInputClass = style({
  selectors: {
    "&:focus-visible": {
      outline: "none",
    },
  },
});

// Class for the <input> in searchable variants and for the text <span> in not searchable variants
export const inputText = style([
  spacingResetStyles,
  uiMD,
  {
    flex: "1 1 auto",
    width: "100%",
    display: "inline-grid",
    gridArea: "1 / 1 / 2 / 3",
    gridTemplateColumns: "0px min-content",
    boxSizing: "border-box",
    color: color.foreground.primary,
    borderStyle: "none",
    backgroundColor: "transparent",
    overflow: "hidden",
    textOverflow: "ellipsis",
    selectors: {
      "&:focus-visible": {
        outlineStyle: "none",
      },
      "&::placeholder, &[data-placeholder=true]": {
        color: color.foreground.secondary,
      },
      "&[disabled], span.&, &[readonly]": {
        pointerEvents: "none",
      },
      "span.&": {
        display: "block",
      },
      [`span.&:has(${stackClasses.classNames.base})`]: {
        display: "flex",
      },
    },
  },
]);

export const startAdornmentGaps = {
  lg: {
    var: input.gap.horizontal.standard.lg,
  },
  md: {
    var: input.gap.horizontal.standard.md,
  },
  sm: {
    var: input.gap.horizontal.standard.sm,
  },
};
export const startAdornment = recipe({
  base: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxSizing: "content-box",
  },
  variants: {
    size: {
      lg: {
        paddingInlineEnd: startAdornmentGaps.lg.var,
      },
      md: {
        paddingInlineEnd: startAdornmentGaps.md.var,
      },
      sm: {
        paddingInlineEnd: startAdornmentGaps.sm.var,
      },
    },
  },
});

globalStyle(`${startAdornment.classNames.base} path`, {
  pointerEvents: "none",
});

export const fieldPaddings = {
  lg: {
    var: input.paddingStartEnd.standard.px.lg,
  },
  md: {
    var: input.paddingStartEnd.standard.px.md,
  },
  sm: {
    var: input.paddingStartEnd.standard.px.sm,
  },
};
export const field = recipe({
  base: [
    baseStyles,
    uiMD,
    resetStyles,
    {
      flexWrap: "wrap",
      justifyContent: "space-between",
      display: "flex",
      alignItems: "center",
      position: "relative",
      color: color.foreground.primary,
      borderStyle: "solid",
      borderWidth: size.borderWidth.ui.sm,
      borderColor: color.border.strong.default,
      backgroundColor: color.background.fill.input,
      width: "100%",
      transitionProperty: "border-color",
      transitionDuration: themeVars.animation.hover.sm,
      transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      selectors: {
        [`${root.classNames.variants.inline.true} &`]: {
          backgroundColor: "transparent",
          borderColor: "transparent",
          width: "auto",
          minWidth: 0,
        },
      },
    },
  ],
  variants: {
    searchable: {
      true: {
        selectors: {
          [`${root.classNames.base}:not([data-disabled]):not([data-readonly]) &`]:
            {
              cursor: "text",
            },
          [`&:has(${inputText}:focus-visible)`]: {
            outline: `${size.borderWidth.focus} solid ${color.border.focus.default}`,
            outlineOffset: size.dimension[2],
          },
        },
      },
      false: {
        selectors: {
          [`${root.classNames.base}:not([data-disabled]):not([data-readonly]) &`]:
            {
              cursor: "pointer",
            },
          [`&[data-open=false]:has(${selectInputClass}:focus-visible:not([disabled])), &[data-open=false]:has(${selectInputClass}:focus:not([disabled])), &[data-open=true]:not(:has(${selectInputClass}))`]:
            {
              outline: `${size.borderWidth.focus} solid ${color.border.focus.default}`,
              outlineOffset: size.dimension[2],
            },
        },
      },
    },
    readOnlyWithSelection: {
      true: {
        cursor: "text",
      },
      false: {},
    },
    size: {
      lg: {
        minHeight: themeVars.input.area.standard.lg,
        borderRadius: input.radius.object.lg,
        paddingInlineStart: fieldPaddings.lg.var,
      },
      md: {
        minHeight: themeVars.input.area.standard.md,
        borderRadius: input.radius.object.md,
        paddingInlineStart: fieldPaddings.md.var,
      },
      sm: {
        minHeight: themeVars.input.area.standard.sm,
        borderRadius: input.radius.object.sm,
        paddingInlineStart: fieldPaddings.sm.var,
      },
    },
    hasError: {
      true: {
        selectors: {
          [`${root.classNames.base}:not([data-disabled=true]) &`]: {
            borderColor: color.border.critical.default,
          },
          [`${root.classNames.base}:not([data-disabled=true]) &:hover`]: {
            borderColor: color.border.critical.hover,
          },
        },
      },
      false: {
        selectors: {
          [`${root.classNames.variants.inline.false}:not([data-disabled]) &:not(:has(${inputText}:focus-visible)):hover`]:
            {
              borderColor: color.border.strong.hover,
            },
        },
      },
    },
    multiple: {
      true: {},
      false: {},
    },
    autoWidth: {
      true: {
        width: "auto",
        maxWidth: "100%",
      },
      false: {},
    },
  },
});

export const inputContainerPaddings = {
  lg: {
    var: input.dev.valueContainerPadding.lg,
  },
  md: {
    var: input.dev.valueContainerPadding.md,
  },
  sm: {
    var: input.dev.valueContainerPadding.sm,
  },
};
export const inputContainer = style({
  flexWrap: "wrap",
  gap: size.dimension[4], // same for all modes
  overflow: "visible", // Ensure tag focus outline is visible.
  minWidth: 0, // Fix flex item overflowing parent on Firefox.
  display: "flex",
  boxAlign: "center",
  boxSizing: "border-box",
  alignItems: "center",
  position: "relative",
  flex: "1 1 0%",
  selectors: {
    [`${field.classNames.variants.size.lg}:not(${field.classNames.variants.multiple.true}) &`]:
      {
        paddingBlock: calc.subtract(
          inputContainerPaddings.lg.var,
          size.borderWidth.ui.sm
        ),
      },
    [`${field.classNames.variants.size.lg} &${singleLine}`]: {
      paddingBlock: calc.subtract(
        inputContainerPaddings.lg.var,
        size.borderWidth.ui.sm
      ),
    },
    [`${field.classNames.variants.size.md}:not(${field.classNames.variants.multiple.true}) &`]:
      {
        paddingBlock: calc.subtract(
          inputContainerPaddings.md.var,
          size.borderWidth.ui.sm
        ),
      },
    [`${field.classNames.variants.size.md} &${singleLine}`]: {
      paddingBlock: calc.subtract(
        inputContainerPaddings.md.var,
        size.borderWidth.ui.sm
      ),
    },
    [`${field.classNames.variants.size.sm}:not(${field.classNames.variants.multiple.true}) &`]:
      {
        paddingBlock: calc.subtract(
          inputContainerPaddings.sm.var,
          size.borderWidth.ui.sm
        ),
      },
    [`${field.classNames.variants.size.sm} &${singleLine}`]: {
      paddingBlock: calc.subtract(
        inputContainerPaddings.sm.var,
        size.borderWidth.ui.sm
      ),
    },
    [`${field.classNames.variants.multiple.true} &:not(${singleLine})`]: {
      paddingBlock: themeVars.size.dimension[3],
    },
    [`${field.classNames.variants.size.lg}.${field.classNames.variants.multiple.true} &:not(${singleLine})`]:
      {
        minHeight: calc.subtract(
          themeVars.input.area.standard.lg,
          themeVars.size.dimension[3]
        ),
      },
    [`${field.classNames.variants.size.md}.${field.classNames.variants.multiple.true} &:not(${singleLine})`]:
      {
        minHeight: calc.subtract(
          themeVars.input.area.standard.md,
          themeVars.size.dimension[3]
        ),
      },
    [`${field.classNames.variants.size.sm}.${field.classNames.variants.multiple.true} &:not(${singleLine})`]:
      {
        minHeight: calc.subtract(
          themeVars.input.area.standard.sm,
          themeVars.size.dimension[3]
        ),
      },
  },
});

export const indicatorsContainer = style({
  zIndex: 1,
  selectors: {
    [`${field.classNames.variants.size.lg} &`]: {
      paddingInlineStart: input.gap.horizontal.standard.lg,
    },
    [`${field.classNames.variants.size.md} &`]: {
      paddingInlineStart: input.gap.horizontal.standard.md,
    },
    [`${field.classNames.variants.size.sm} &`]: {
      paddingInlineStart: input.gap.horizontal.standard.sm,
    },
  },
});

export const dropdownIndicator = recipe({
  base: {
    color: color.foreground.secondary,
    height: "100%",
    display: "flex",
    alignItems: "center",

    selectors: {
      [`${field.classNames.variants.size.lg} &`]: {
        paddingInlineStart: input.gap.horizontal.standard.lg,
        paddingInlineEnd: input.paddingStartEnd.standard.lg,
      },
      [`${field.classNames.variants.size.md} &`]: {
        paddingInlineStart: input.gap.horizontal.standard.md,
        paddingInlineEnd: input.paddingStartEnd.standard.md,
      },
      [`${field.classNames.variants.size.sm} &`]: {
        paddingInlineStart: input.gap.horizontal.standard.sm,
        paddingInlineEnd: input.paddingStartEnd.standard.sm,
      },
      "&:disabled": {
        color: color.foreground.disabled.default,
      },
      [`${root.classNames.base}:not([data-disabled]) &`]: {
        cursor: "pointer",
      },
    },
    // touch target
    "@media": {
      "(pointer: coarse)": {
        selectors: {
          "&::after": {
            content: "",
            position: "absolute",
            insetInlineEnd: 0,
            height: "100%",
          },
          [`${field.classNames.variants.size.lg} &::after`]: {
            width: size.dimension[48],
          },
          [`${field.classNames.variants.size.md} &::after`]: {
            width: size.dimension[40],
          },
          [`${field.classNames.variants.size.sm} &::after`]: {
            width: size.dimension[32],
          },
        },
      },
    },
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

export const icon = recipe({
  base: {
    pointerEvents: "none",
  },
});

export const disabled = style({
  selectors: {
    "&&": {
      color: color.foreground.disabled.default,
    },
  },
});

export const placeholder = style({
  color: color.foreground.secondary,
});

export const iconWrapper = style({
  display: "flex",
  alignItems: "center",
  color: color.foreground.inverse,
  selectors: {
    [`${root.classNames.base}[data-disabled] &`]: {
      color: color.foreground.disabled.inverse,
    },
  },
});

export const itemLabel = style({
  paddingBlockStart: themeVars.selection.paddingTop.child,
});

// Without a ramp of its own the wrapper's strut comes from the document font and
// pushes the first line down.
export const renderListItemSlot = style([
  uiMD,
  {
    flex: "1 1 auto",
    minWidth: 0,
  },
]);

export const checkbox = style({
  pointerEvents: "none",
  flexShrink: 0,
});

// Above `Menu`'s own row floor, which the checkbox outgrows in compact density.
// The single-select adornments need no counterpart: `Menu` already floors the row
// at the band they occupy.
globalStyle(`${menuItemContent}:has(${checkbox})`, {
  minHeight: themeVars.control.boundingBox.area.square.sm,
});

export const divider = recipe({
  variants: {
    size: {
      lg: {
        marginBlock: themeVars.selection.paddingTopBottom.child["2xlNext"],
        marginInline: calc.negate(
          themeVars.selection.paddingStartEnd.child["2xlNext"]
        ),
      },
      md: {
        marginBlock: themeVars.selection.paddingStartEnd.child.xlNext,
        marginInline: calc.negate(
          themeVars.selection.paddingStartEnd.child.xlNext
        ),
      },
      sm: {
        marginBlock: themeVars.selection.paddingTopBottom.child.lg,
        marginInline: calc.negate(themeVars.selection.paddingStartEnd.child.lg),
      },
    },
  },
});

globalStyle(`${menuItemContent} ${textClasses.classNames.base}`, {
  overflowWrap: "anywhere",
});

globalStyle(
  `${root.classNames.base}[data-disabled] ${chipStyles.root.classNames.base}, ${root.classNames.base} ${chipStyles.root.classNames.variants.disabled.true}`,
  {
    cursor: "not-allowed",
  }
);
globalStyle(`${inputContainer} ${chipStyles.root.classNames.base}`, {
  maxWidth: calc.subtract("100%", size.dimension[16]),
});
globalStyle(`${inputContainer} ${chipGroupClass}`, {
  width: "100%",
});

globalStyle(
  `${menuItemContent}:has(${selectedIcon}) ${textClasses.classNames.base}`,
  {
    paddingBlockStart: themeVars.selection.paddingTop.child,
  }
);

globalStyle(
  `${menuItemContent}:has(${checkbox}) ${textClasses.classNames.base}`,
  {
    paddingBlockStart: themeVars.selection.paddingTop.child,
  }
);

export type Variants = Omit<
  NonNullable<RecipeVariants<typeof field>>,
  "readOnlyWithSelection" | "hasError" | "searchable"
>;

export const virtualizedListItem = style({
  position: "absolute",
  insetBlockStart: 0,
  insetInlineStart: 0,
  width: "100%",
});

export const virtualizationContainer = style({
  position: "relative",
  width: "100%",
});
