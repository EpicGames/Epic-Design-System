import { style, globalStyle } from "@vanilla-extract/css";
import { themeVars } from "../../theme";
import { baseTextStyles } from "./base.css";

const baseList = style([
  baseTextStyles,
  {
    fontFamily: `${themeVars.font.family.base}, sans-serif`,
    fontWeight: themeVars.font.weight.regular,
    lineHeight: themeVars.size.lineHeight[165],
  },
]);

export const list2XL = style([
  baseList,
  {
    fontSize: themeVars.typography.text.size["2xl"],
    letterSpacing: themeVars.typography.text.letterSpacing["2xl"],
    paddingInlineStart: themeVars.size.dimension[14],
  },
]);

export const listXL = style([
  baseList,
  {
    fontSize: themeVars.typography.text.size["xl"],
    letterSpacing: themeVars.typography.text.letterSpacing["xl"],
    paddingInlineStart: themeVars.size.dimension[12],
  },
]);

export const listLG = style([
  baseList,
  {
    fontSize: themeVars.typography.text.size["lg"],
    letterSpacing: themeVars.typography.text.letterSpacing["lg"],
    paddingInlineStart: themeVars.size.dimension[12],
  },
]);

export const listMD = style([
  baseList,
  {
    fontSize: themeVars.typography.text.size["md"],
    letterSpacing: themeVars.typography.text.letterSpacing["md"],
    paddingInlineStart: themeVars.size.dimension[10],
  },
]);

export const listSM = style([
  baseList,
  {
    fontSize: themeVars.typography.text.size["sm"],
    letterSpacing: themeVars.typography.text.letterSpacing["sm"],
    paddingInlineStart: themeVars.size.dimension[8],
  },
]);

export const listXS = style([
  baseList,
  {
    fontSize: themeVars.typography.text.size["xs"],
    letterSpacing: themeVars.typography.text.letterSpacing["xs"],
    paddingInlineStart: "7px",
  },
]);

globalStyle(`${listLG} > li:not(:last-child)`, {
  marginBlockEnd: themeVars.size.dimension[8],
});

globalStyle(`${listMD} > li:not(:last-child)`, {
  marginBlockEnd: themeVars.size.dimension[8],
});

globalStyle(`${listSM} > li:not(:last-child)`, {
  marginBlockEnd: themeVars.size.dimension[8],
});

globalStyle(
  `${listXS} > ul, ${listSM} > ul, ${listMD} > ul, ${listLG} > ul, ${listSM} > ul, ${listXL} > ul, ${listSM} > ul, ${list2XL} > ul`,
  { listStyleType: "initial" }
);

globalStyle(`${listXS} > ul`, {
  paddingInlineStart: themeVars.size.dimension[24],
});

globalStyle(`${listSM} > ul`, {
  paddingInlineStart: themeVars.size.dimension[28],
});

globalStyle(`${listMD} > ul`, {
  paddingInlineStart: themeVars.size.dimension[32],
});

globalStyle(`${listLG} > ul`, {
  paddingInlineStart: "36px",
});

globalStyle(`${listXL} > ul`, {
  paddingInlineStart: themeVars.size.dimension[40],
});

globalStyle(`${list2XL} > ul`, {
  paddingInlineStart: themeVars.size.dimension[48],
});
