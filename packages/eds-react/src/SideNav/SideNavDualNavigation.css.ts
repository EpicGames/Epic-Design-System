import { globalStyle, style } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import { root, standardWidthVar } from "./primitives.css";

export const dualNavigation = style({
  display: "flex",
  alignItems: "flex-start",
  gap: themeVars.size.dimension[16],
  vars: {
    [standardWidthVar]: "280px",
  },
});

/* Descendant (not direct child) so intermediate layout elements between the
 * wrapper and SideNavRoot don't silently break the width override. */
globalStyle(`${dualNavigation} .${root}`, {
  width: "auto",
});
