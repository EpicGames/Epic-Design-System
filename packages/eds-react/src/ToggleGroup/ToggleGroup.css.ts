import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const group = style({
  borderRadius: themeVars.size.borderRadius[6],
  width: "fit-content",
  display: "flex",
  alignItems: "center",
});
