import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const table = style({});

export const scrollRegion = style({
  overflowX: "auto",
  overscrollBehaviorX: "contain",
  width: "100%",
  // Lets the region shrink below its content width inside flex/grid parents, so
  // it scrolls rather than pushing the layout wider.
  minWidth: 0,
  selectors: {
    // An outline rather than a pseudo-element ring: it is painted outside the
    // layout box, so the region's own overflow cannot clip it.
    "&:focus-visible": {
      outline: `${themeVars.size.borderWidth.focus} solid ${themeVars.color.border.focus.default}`,
      outlineOffset: `calc(-1 * ${themeVars.size.borderWidth.focus})`,
      borderRadius: themeVars.table.radius.focus,
    },
  },
});

export const row = style({});

export const skeleton = style({
  minWidth: themeVars.table.area.skeleton,
});

export const cell = style({
  position: "relative",
  verticalAlign: "middle",
});

export const column = style({
  whiteSpace: "nowrap",
});

export const orderIcon = style({
  selectors: {
    "&&": { marginInlineStart: themeVars.table.gap },
  },
});

export const emptyMessageLoadingIndicatorContainer = style({
  height: themeVars.size.dimension[64],
  width: themeVars.size.dimension[64],
});

export const emptyMessageDescription = style({
  textAlign: "center",
});

export const collapsibleIconButton = style({
  selectors: {
    "&&": { display: "block" },
  },
});

export const collapsibleIcon = style({
  selectors: {
    "&&": { height: "100%" },
  },
});

export const collapsibleInlineIconButton = style({
  selectors: {
    "&&": {
      flexShrink: 0,
      marginInlineEnd: themeVars.table.paddingStartEnd.cell,
    },
  },
});

export const collapsibleInlineCellContent = style({
  flex: 1,
  minWidth: 0,
});

export const noStretchCell = style({
  selectors: {
    "&&": { width: 1 },
  },
});

export const emptyMessageCell = style({
  selectors: {
    "&&": {
      padding: `${themeVars.table.paddingTopBottom.infobox} ${themeVars.table.paddingStartEnd.infobox}`,
    },
  },
});
