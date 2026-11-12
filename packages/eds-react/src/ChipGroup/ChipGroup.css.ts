import { style } from "@vanilla-extract/css";

export const root = style({
  // empty style files are not emitted to final build causing an issue with a reference to the file that doesn't exist
  // so just applying visibility as a default prop to prevent the issue
  visibility: "initial",
});
