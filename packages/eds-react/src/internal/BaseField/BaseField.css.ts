import { style, globalStyle } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeVars } from "../../theme";

export const flex = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  gap: themeVars.input.gap.vertical,
});

// Use margin instead of gap for the subgrid layout to avoid subgrid alignment and gap issues
export const subgrid = style({
  display: "grid",
  gridTemplateRows: "subgrid",
  gridTemplateColumns: "100%",
  gridRow: "1 / 4",
  alignContent: "start",
});

export const labelRow = recipe({
  base: {
    selectors: {
      [`${subgrid} &`]: {
        alignSelf: "end",
      },
    },
  },
  variants: {
    inline: {
      false: {
        selectors: {
          [`${subgrid} &`]: {
            marginBlockEnd: themeVars.size.dimension[8],
          },
        },
      },
      true: {},
    },
  },
  defaultVariants: {
    inline: false,
  },
});

export const descriptionRow = style({
  selectors: {
    [`${subgrid} &`]: {
      alignSelf: "start",
      marginBlockStart: themeVars.size.dimension[8],
    },
  },
});

globalStyle(
  `${subgrid}:has(${labelRow.classNames.base}):not(:has(${descriptionRow}))`,
  {
    gridRow: "1 / 3",
  }
);

globalStyle(
  `${subgrid}:not(:has(${labelRow.classNames.base})):has(${descriptionRow})`,
  {
    gridRow: "2 / 4",
  }
);

globalStyle(
  `${subgrid}:not(:has(${labelRow.classNames.base})):not(:has(${descriptionRow}))`,
  {
    gridRow: "2 / 3",
  }
);
