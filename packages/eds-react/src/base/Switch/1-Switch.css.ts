import { style } from "@vanilla-extract/css";

export const root = style({ display: "flex" });
export const thumb = style({
  selectors: {
    "&[data-state='checked']": {
      willChange: "transform",
    },
  },
});
