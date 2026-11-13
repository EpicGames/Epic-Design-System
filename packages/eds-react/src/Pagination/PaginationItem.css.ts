import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { globalStyle } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { uiMD } from "../Text/variant-styles/ui.css";
import { linkForPagination } from "../internal/specialCases.css";

/** Lets a page button grow to fit its label, keeping `minWidth` as its smallest size. */
const growingPageStyle = (minWidth: string, paddingInline: string) => ({
  selectors: {
    "&&": {
      width: "auto",
      minWidth,
      paddingInline,
    },
  },
});

export const root = recipe({
  base: [
    uiMD,
    {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      maxWidth: "none", // Override Link style.
      color: themeVars.color.foreground.primary,
      fontWeight: themeVars.font.weight.regular,
      borderRadius: themeVars.size.borderRadius.full,

      selectors: {
        [`&::before`]: {
          borderRadius: themeVars.size.borderRadius.full,
        },
        "&:not(:last-child)": {
          marginInlineEnd: themeVars.size.dimension[4],
        },

        // Override link styles
        [`.${linkForPagination}&`]: {
          fontSize: themeVars.typography.ui.size.md,
        },
        [`.${linkForPagination}&:hover`]: {
          textDecoration: "none",
          color: themeVars.color.foreground.primary,
        },
        [`.${linkForPagination}[aria-disabled="true"]&,.${linkForPagination}[aria-disabled="true"]&:hover`]:
          {
            color: themeVars.color.foreground.disabled.default,
            backgroundColor: themeVars.color.background.fill.disabled.tertiary,
          },
        [`.${linkForPagination}&:focus-visible`]: { outlineStyle: "none" },
      },
    },
  ],
  compoundVariants: [
    {
      variants: {
        disabled: true,
        type: "page",
        selected: true,
      },
      style: {
        backgroundColor: themeVars.color.background.fill.disabled.primary,
      },
    },
    {
      variants: {
        disabled: true,
        type: "end-ellipsis",
      },
      style: {
        opacity: themeVars.opacity.disabled,
      },
    },
    {
      variants: {
        disabled: true,
        type: "start-ellipsis",
      },
      style: {
        opacity: themeVars.opacity.disabled,
      },
    },
    {
      variants: {
        selected: true,
        disabled: false,
        type: "page",
      },
      style: {
        selectors: {
          "&&": {
            color: themeVars.color.foreground.inverse,
            backgroundColor: themeVars.color.background.fill.strong.default,
          },
          "&&:hover": {
            color: themeVars.color.foreground.inverse,
            background: themeVars.color.background.fill.strong.hover,
          },
        },
      },
    },
    {
      variants: {
        size: "md",
        type: "end-ellipsis",
      },
      style: {
        lineHeight: themeVars.action.area["4xl"],
      },
    },
    {
      variants: {
        size: "md",
        type: "start-ellipsis",
      },
      style: {
        lineHeight: themeVars.action.area["4xl"],
      },
    },
    {
      variants: {
        size: "sm",
        type: "end-ellipsis",
      },
      style: {
        lineHeight: themeVars.action.area["3xl"],
      },
    },
    {
      variants: {
        size: "sm",
        type: "start-ellipsis",
      },
      style: {
        lineHeight: themeVars.action.area["3xl"],
      },
    },
    {
      variants: {
        size: "md",
        type: "page",
      },
      style: growingPageStyle(
        themeVars.action.area["4xl"],
        themeVars.size.dimension[8]
      ),
    },
    {
      variants: {
        size: "sm",
        type: "page",
      },
      style: growingPageStyle(
        themeVars.action.area["3xl"],
        themeVars.size.dimension[6]
      ),
    },
  ],
  variants: {
    selected: {
      true: {},
      false: {},
    },
    disabled: {
      true: {},
      false: {},
    },
    size: {
      md: {
        selectors: {
          "&&": {
            height: themeVars.action.area["4xl"],
            width: themeVars.action.area["4xl"],
          },
        },
      },
      sm: {
        selectors: {
          "&&": {
            height: themeVars.action.area["3xl"],
            width: themeVars.action.area["3xl"],
          },
        },
      },
    },
    type: {
      "end-ellipsis": {},
      first: {},
      last: {},
      next: {},
      page: {
        selectors: {
          "&&": {
            paddingBlock: 0,
          },
        },
      },
      previous: {},
      "start-ellipsis": {},
    },
  },
});

globalStyle(
  `${root.classNames.variants.type["next"]} svg, ${root.classNames.variants.type["previous"]} svg`,
  { verticalAlign: "middle" }
);

export type Variants = NonNullable<RecipeVariants<typeof root>>;
