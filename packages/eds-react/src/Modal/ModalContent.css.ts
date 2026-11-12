import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";
import {
  containerClasses,
  modalContent as modalContentStyles,
} from "./Modal.css";
import { modalHeader } from "./ModalHeader.css";
import { modalFooter } from "./ModalFooter.css";

export const modalContent = style({
  overflowY: "auto",
  overflowX: "hidden",
  backgroundColor: themeVars.color.background.elevated.medium,
  paddingInline: themeVars.feedback.padding.lg,
  // Constant block padding leaves room for inner-content focus rings AND keeps
  // the outer box dimensions identical whether the container is scrollable or
  // not, so `useIsOverflown`'s ResizeObserver cannot oscillate at boundary
  // heights.
  paddingBlockStart: themeVars.size.dimension[4],
  paddingBlockEnd: themeVars.size.dimension[4],
  selectors: {
    [`${modalContentStyles.classNames.variants.scrollable.true} &:focus-visible`]:
      {
        // An inset outline rather than an inset box-shadow: a box-shadow on the
        // scroll container itself is clipped along the scroll axis, so the ring
        // is cut off at the top and bottom edges. An outline is painted outside
        // the layout box and is not clipped by the element's own overflow, and
        // (like box-shadow) it never contributes to layout, so it cannot change
        // scrollHeight/clientHeight or re-trigger `useIsOverflown`'s check.
        outline: `${themeVars.size.borderWidth[2]} solid ${themeVars.color.border.focus.default}`,
        outlineOffset: `calc(-1 * ${themeVars.size.borderWidth[2]})`,
      },
    [`${containerClasses.classNames.variants.position.side} &`]: {
      display: "flex",
      flex: 1,
      flexDirection: "column",
    },
    [`${modalContentStyles.classNames.base}:not(:has(${modalFooter.classNames.base})) &`]:
      {
        paddingBlockEnd: themeVars.feedback.padding.lg,
      },
    [`${modalContentStyles.classNames.base}:not(:has(${modalHeader.classNames.base})) &`]:
      {
        paddingBlockStart: themeVars.feedback.padding.lg,
      },
  },
});
