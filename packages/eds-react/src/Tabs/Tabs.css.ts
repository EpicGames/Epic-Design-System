import { globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";

export const root = style({
  width: "100%",
  boxSizing: "content-box",
});

export const animated = recipe({
  variants: {
    animating: {
      true: {},
      false: {},
    },
  },
});

export const tabList = recipe({
  base: {
    position: "relative",
    width: "100%",
    padding: "4px 4px", // Make the focus ring visible outside of the parent container.
    margin: "-4px -4px",
    selectors: {
      "&::-webkit-scrollbar": { display: "none" }, // Hide scrollbar for Chrome and Safari.
    },
  },
  variants: {
    align: {
      start: { justifyContent: "flex-start" },
      center: { justifyContent: "center" },
      end: { justifyContent: "flex-end" },
    },
    disableScroll: {
      true: {},
      false: {
        overflowX: "auto",
        scrollbarWidth: "none", // Hide scrollbar for Firefox.
      },
    },
  },
});

globalStyle(`${tabList.classNames.base} *`, {
  boxSizing: "content-box",
});

export const columnGap = recipe({
  variants: {
    size: {
      lg: {
        columnGap: themeVars.navigation.gap.external.lg,
      },
      md: {
        columnGap: themeVars.navigation.gap.external.md,
      },
      sm: {
        columnGap: themeVars.navigation.gap.external.sm,
      },
    },
  },
});

export const content = style({
  maxWidth: "100%",
  // TODO: The WAI ARIA Tabs Pattern requires that the content (aka tabpanel) is focusable in some cases:
  //  "When the tabpanel does not contain any focusable elements or the first element with content is not focusable,
  //   the tabpanel should set tabindex="0" to include it in the tab sequence of the page."
  //  This is not currently covered in EDS designs, so the code below tries to make the focus outline of the content
  //  match the look of the focus outline of the tabs.
  outline: "none",
  selectors: {
    "&:focus-visible": {
      outlineStyle: "solid",
      outlineColor: themeVars.color.border.focus.default,
      outlineWidth: themeVars.size.borderWidth[2],
      borderRadius: themeVars.size.borderRadius[2],
      outlineOffset: themeVars.size.dimension[6],
    },
  },
});

export const tabListWrapper = style({
  position: "relative",
  flex: "1 0 0",
  alignSelf: "stretch",
  maxWidth: "100%",
  minWidth: 0, // Allow flex item to shrink below content size
});

export const scrollButtonContainer = recipe({
  base: {
    position: "absolute",
    zIndex: 1,
    // eslint-disable-next-line custom/prefer-logical-properties -- The horizontal rail uses physical Y coordinates with translateY and height.
    top: "50%",
    transform: "translateY(-50%)",
  },
  variants: {
    dir: {
      ltr: {},
      rtl: {},
    },
    side: {
      left: {},
      right: {},
    },
  },
  compoundVariants: [
    {
      variants: {
        dir: "ltr",
        side: "left",
      },
      style: {
        insetInlineStart: 0,
      },
    },
    {
      variants: {
        dir: "ltr",
        side: "right",
      },
      style: {
        insetInlineEnd: 0,
      },
    },
    {
      variants: {
        dir: "rtl",
        side: "left",
      },
      style: {
        insetInlineEnd: 0,
      },
    },
    {
      variants: {
        dir: "rtl",
        side: "right",
      },
      style: {
        insetInlineStart: 0,
      },
    },
  ],
});

export const scrollButton = style({
  backdropFilter: themeVars.effect.material.blur[25],
});

export const divider = style({
  position: "absolute",
  width: "100%",
  // eslint-disable-next-line custom/prefer-logical-properties -- The horizontal rail uses physical Y coordinates with translateY and height.
  bottom: 0,
  alignSelf: "stretch",
  borderRadius: themeVars.size.borderRadius[2],
  backgroundColor: themeVars.color.border.subdued,
  height: themeVars.size.dimension[2],
});

export const underline = style({
  position: "absolute",
  insetBlockEnd: themeVars.size.borderRadius[4],
  insetInlineStart: 0,
  blockSize: themeVars.size.borderRadius[2],
  backgroundColor: themeVars.color.background.fill.accent.primary.default,
  borderRadius: themeVars.size.borderRadius[2],
  opacity: 0,
  pointerEvents: "none",
  transitionProperty: "none",
  transitionDuration: themeVars.animation.duration[150],
  transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
  selectors: {
    [`${animated.classNames.variants.animating.true} &`]: {
      opacity: 1,
      transitionProperty: "transform, width",
    },
  },
});
