import { recipe } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";
import { containerClasses } from "./Modal.css";

export const modalFooter = recipe({
  base: {
    padding: themeVars.feedback.padding.lg,
    alignItems: "center",
    alignSelf: "stretch",
    backgroundColor: themeVars.color.background.elevated.medium,
    WebkitBackdropFilter: themeVars.effect.material.blur[75], // Needed for safari
    backdropFilter: themeVars.effect.material.blur[75],
    borderEndStartRadius: themeVars.feedback.modal.radius, // The blur effect is overriding the parent border radius
    borderEndEndRadius: themeVars.feedback.modal.radius,
    selectors: {
      [`${containerClasses.classNames.variants.fullWidthButtons.false} &`]: {
        justifyContent: "flex-end",
      },
    },
  },
  variants: {
    scrollPosition: {
      top: {
        boxShadow: themeVars.shadow.top.md,
      },
      middle: {
        boxShadow: themeVars.shadow.top.md,
      },
      bottom: {},
      none: {},
    },
  },
});
