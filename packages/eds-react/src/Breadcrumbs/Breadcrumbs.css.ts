import { style, createVar } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";

export const listGapVar = createVar();

export const list = style({
  listStyle: "none",
  paddingInlineStart: 0,
  paddingBlock: themeVars.size.dimension[2],
  marginBlockStart: 0,
  marginBlockEnd: 0,
  fontSize: 0,
  selectors: {
    "&&": {
      flexDirection: "row",
      gap: listGapVar,
    },
  },
  vars: {
    [listGapVar]: themeVars.size.dimension[6],
  },
});

export const icon = recipe({
  variants: {
    variant: {
      primary: {
        color: themeVars.color.foreground.accent,
      },
      secondary: {
        color: themeVars.color.foreground.primary,
      },
    },
  },
});
