import { style } from "@vanilla-extract/css";
import { resetStyles } from "../internal/0-baseStyles.css";
import { themeVars } from "../theme";

export const list = style([
  resetStyles,
  {
    display: "flex",
    gap: themeVars.size.dimension[4],
  },
]);
