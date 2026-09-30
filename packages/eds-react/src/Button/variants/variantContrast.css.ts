// Copyright Epic Games, Inc. All Rights Reserved.

import { style } from "@vanilla-extract/css";
import { themeVars } from "../../theme";
import { baseButtonClasses } from "../../base/Button/1-Button.css";

export const contrast = style({
  background: themeVars.color.background.fill.strong.default,
  color: themeVars.color.foreground.inverse,
  border: "none",
  transitionProperty: "background-color",
  transitionDuration: themeVars.animation.hover.sm,
  transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,
  selectors: {
    "&:hover, &:active:focus-visible:not([aria-disabled])": {
      background: themeVars.color.background.fill.strong.hover,
    },
    "&:active": {
      background: themeVars.color.background.fill.strong.press,
    },
    "&:disabled, &[aria-disabled='true']": {
      background: themeVars.color.background.fill.disabled.primary,
      color: themeVars.color.foreground.disabled.default,
    },
    [`${baseButtonClasses.classNames.variants.loading.true}&`]: {
      background: themeVars.color.background.fill.subdued.default,
    },
  },
});
