import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

// A native modal `<dialog>` standing in for a third-party modal in the
// "In third-party modal" story.
export const thirdPartyDialogStyles = style({
  // A modal `<dialog>` is a scroll container by default, which would clip the list.
  overflow: "visible",
  width: 400,
  // Tall enough that the open list stays within the dialog's bounds.
  minHeight: 440,
  // The native `<dialog>` is white by default; theme it so the content is legible.
  backgroundColor: themeVars.color.background.elevated.medium,
  color: themeVars.color.foreground.primary,
  // Replace the browser's thick `currentColor` border, which reads as a focus ring.
  border: `${themeVars.size.borderWidth[1]} solid ${themeVars.color.border.subtle}`,
  borderRadius: themeVars.feedback.modal.radius,
  boxShadow: themeVars.shadow.bottom.md,
  selectors: {
    "&::backdrop": {
      background: themeVars.color.background.backdrop.primary,
    },
  },
});
