import { style, globalStyle } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { codeBlock } from "../Text/variant-styles/code-block.css";

export const root = style({
  backgroundColor: themeVars.color.background.fill.faint,
  borderRadius: themeVars.feedback.radius.object.sm,
  borderWidth: themeVars.size.borderWidth.ui.sm,
  borderStyle: "solid",
  borderColor: themeVars.color.border.strong.default,
  padding: themeVars.feedback.padding.lg,
  maxWidth: "fit-content",
  position: "relative",
});

export const syntaxHighlighter = style([
  codeBlock,
  {
    margin: 0,
    overflow: "auto",
    textAlign: "start",
    color: themeVars.color.foreground.primary,
    marginInlineEnd: themeVars.feedback.padding.lg,
    paddingInlineEnd: themeVars.feedback.padding.lg,
  },
]);

export const copyButton = style({
  selectors: {
    "&&": {
      position: "absolute",
    },
  },
  insetBlockStart: themeVars.feedback.padding.lg,
  insetInlineEnd: themeVars.feedback.padding.lg,
});

// Override user agent stylesheet for code elements
globalStyle(`${syntaxHighlighter} code`, {
  fontFamily: themeVars.font.family.code,
});

globalStyle(`${syntaxHighlighter} pre`, {
  fontFamily: themeVars.font.family.code,
});

globalStyle(`${syntaxHighlighter} .token.keyword`, {
  color: themeVars.color.palette.blue[400],
  fontWeight: "bold",
});

globalStyle(`${syntaxHighlighter} .token.operator`, {
  color: themeVars.color.foreground.primary,
});

globalStyle(`${syntaxHighlighter} .token.boolean`, {
  color: themeVars.color.palette.blue[400],
});

globalStyle(`${syntaxHighlighter} .token.null`, {
  color: themeVars.color.palette.blue[400],
});

globalStyle(`${syntaxHighlighter} .token.important`, {
  color: themeVars.color.palette.red[400],
  fontWeight: "bold",
});

// Strings and characters (Orange in VS Dark)
globalStyle(`${syntaxHighlighter} .token.string`, {
  color: themeVars.color.palette.orange[400],
});

globalStyle(`${syntaxHighlighter} .token.char`, {
  color: themeVars.color.palette.orange[400],
});

globalStyle(
  `${syntaxHighlighter} .token.attr-value, ${syntaxHighlighter} .token.tag.attr-value`,
  {
    color: themeVars.color.palette.yellow[400],
  }
);

globalStyle(`${syntaxHighlighter} .token.regex`, {
  color: themeVars.color.palette.red[400],
});

globalStyle(`${syntaxHighlighter} .token.number`, {
  color: themeVars.color.palette.green[300],
});

globalStyle(`${syntaxHighlighter} .token.symbol`, {
  color: themeVars.color.palette.green[300],
});

globalStyle(`${syntaxHighlighter} .token.function`, {
  color: themeVars.color.palette.yellow[400],
});

globalStyle(`${syntaxHighlighter} .token.function-name`, {
  color: themeVars.color.palette.yellow[400],
});

globalStyle(`${syntaxHighlighter} .token.method`, {
  color: themeVars.color.palette.yellow[400],
});

globalStyle(`${syntaxHighlighter} .token.class-name`, {
  color: themeVars.color.palette.cyan[400],
});

globalStyle(`${syntaxHighlighter} .token.builtin`, {
  color: themeVars.color.palette.cyan[400],
});

globalStyle(`${syntaxHighlighter} .token.primitive`, {
  color: themeVars.color.palette.blue[400],
});

// Variables and properties (Light blue in VS Dark)
globalStyle(`${syntaxHighlighter} .token.variable`, {
  color: themeVars.color.palette.cyan[300],
});

globalStyle(`${syntaxHighlighter} .token.property`, {
  color: themeVars.color.palette.cyan[300],
});

globalStyle(`${syntaxHighlighter} .token.property-access`, {
  color: themeVars.color.palette.cyan[300],
});

globalStyle(`${syntaxHighlighter} .token.tag`, {
  color: themeVars.color.palette.blue[400],
});

globalStyle(`${syntaxHighlighter} .token.tag .token.punctuation`, {
  color: themeVars.color.foreground.primary,
});

globalStyle(`${syntaxHighlighter} .token.attr-name`, {
  color: themeVars.color.palette.lime[400],
});

globalStyle(`${syntaxHighlighter} .token.attribute`, {
  color: themeVars.color.palette.cyan[300],
});

globalStyle(`${syntaxHighlighter} .token.comment`, {
  color: themeVars.color.palette.green[400],
  fontStyle: "italic",
});

globalStyle(`${syntaxHighlighter} .token.prolog`, {
  color: themeVars.color.palette.green[400],
  fontStyle: "italic",
});

globalStyle(`${syntaxHighlighter} .token.doctype`, {
  color: themeVars.color.palette.green[400],
  fontStyle: "italic",
});

globalStyle(`${syntaxHighlighter} .token.cdata`, {
  color: themeVars.color.palette.green[400],
  fontStyle: "italic",
});

globalStyle(`${syntaxHighlighter} .token.punctuation`, {
  color: themeVars.color.foreground.primary,
});
globalStyle(`${syntaxHighlighter} .token.tag.script.punctuation`, {
  color: themeVars.color.palette.pink[400],
});

globalStyle(`${syntaxHighlighter} .attr-value.punctuation.attr-equals`, {
  color: themeVars.color.palette.pink[400],
});

globalStyle(`${syntaxHighlighter} .token.delimiter`, {
  color: themeVars.color.foreground.primary,
});

globalStyle(`${syntaxHighlighter} .token.selector`, {
  color: themeVars.color.palette.amber[600],
});

globalStyle(`${syntaxHighlighter} .token.atrule`, {
  color: themeVars.color.palette.amber[600],
});

globalStyle(`${syntaxHighlighter} .token.url`, {
  color: themeVars.color.palette.blue[500],
  textDecoration: "underline",
});

globalStyle(`${syntaxHighlighter} .token.url-reference`, {
  color: themeVars.color.palette.blue[500],
  textDecoration: "underline",
});

globalStyle(`${syntaxHighlighter} .token.inserted`, {
  backgroundColor: themeVars.color.palette.green[100],
  color: themeVars.color.palette.green[700],
});

globalStyle(`${syntaxHighlighter} .token.deleted`, {
  backgroundColor: themeVars.color.palette.red[100],
  color: themeVars.color.palette.red[700],
});

globalStyle(`${syntaxHighlighter} .token.bold`, {
  fontWeight: "bold",
});

globalStyle(`${syntaxHighlighter} .token.italic`, {
  fontStyle: "italic",
});
