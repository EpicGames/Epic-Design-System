import { style } from "@vanilla-extract/css";

export const baseStyles = style({
  boxSizing: "border-box",
  textDecoration: "none",
});

export const spacingResetStyles = style({
  margin: 0,
  padding: 0,
});

export const resetStyles = style([
  spacingResetStyles,
  {
    border: "none",
    outline: "none",
    listStyle: "none",
    backgroundColor: "transparent",
  },
]);
