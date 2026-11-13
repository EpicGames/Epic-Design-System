import { calc } from "@vanilla-extract/css-utils";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { themeVars } from "../theme";
import { baseStyles, resetStyles } from "../internal/0-baseStyles.css";
import { animated } from "../Tabs/Tabs.css";

export const tabClasses = recipe({
  base: [
    baseStyles,
    resetStyles,
    {
      display: "inline-flex",
      justifyContent: "center",
      alignItems: "center",
      position: "relative", // For active underline pseudo-element positioning
      whiteSpace: "nowrap",
      color: themeVars.color.foreground.secondary,
      cursor: "pointer",
      transitionProperty: "color",
      transitionDuration: themeVars.animation.hover.sm,
      transitionTimingFunction: themeVars.animation.easing.easeInOutQuad,

      selectors: {
        "&:hover:not(:disabled):not([disabled])": {
          color: themeVars.color.foreground.primary,
        },
        // For NavLink and other components when using the "as" prop
        ":not(button).&": {
          lineHeight: themeVars.size.dimension[40], // centers text vertically like in <button>
        },
        "&[data-state='active']:active": {},
        "&[data-state='active']": {
          color: themeVars.color.foreground.primary,
        },
        // Doubled to outrank the hover rule; guarded so pressing a disabled tab
        // keeps the disabled colour.
        "&&:active:not([data-state='active']):not(:disabled):not([disabled])": {
          color: themeVars.color.foreground.secondary,
        },
        "&[data-state='active']:hover:not(:active):not(:disabled):not([disabled])":
          {},
        "&:focus-visible::after": {
          zIndex: 1,
          content: "''",
          boxSizing: "border-box",
          width: calc.add(
            "100%",
            themeVars.size.dimension[4],
            calc.multiply(2, themeVars.size.borderWidth[2])
          ),
          position: "absolute",
          borderStyle: "solid",
          borderColor: themeVars.color.border.focus.default,
          borderWidth: themeVars.size.borderWidth[2],
          borderRadius: themeVars.size.borderRadius[5],
        },
        "&:disabled, &[disabled]": {
          color: themeVars.color.foreground.disabled.default,
          // No `pointer-events: none`: it would make the tab a non-target and
          // hide the cursor. `Tab` blocks activation itself.
          cursor: "not-allowed",
          opacity: themeVars.opacity.disabled,
        },
      },
    },
  ],
  variants: {
    size: {
      lg: {
        gap: themeVars.navigation.gap.internal.lg,
        height: themeVars.navigation.area.lg,
        selectors: {
          "&:focus-visible::after": {
            height: calc.add(
              themeVars.navigation.icon.lg,
              themeVars.size.dimension[4]
            ),
          },
        },
      },
      md: {
        gap: themeVars.navigation.gap.internal.md,
        height: themeVars.navigation.area.md,
        selectors: {
          "&:focus-visible::after": {
            height: calc.add(
              themeVars.navigation.icon.md,
              themeVars.size.dimension[4]
            ),
          },
        },
      },
      sm: {
        gap: themeVars.navigation.gap.internal.sm,
        height: themeVars.navigation.area.sm,
        selectors: {
          "&:focus-visible::after": {
            height: calc.add(
              themeVars.navigation.icon.sm,
              themeVars.size.dimension[4]
            ),
          },
        },
      },
    },
    selected: {
      true: {
        color: themeVars.color.foreground.primary,
        selectors: {
          [`${animated.classNames.variants.animating.false} &:disabled::before`]:
            {
              backgroundColor:
                themeVars.color.background.fill.disabled.secondary,
            },
          [`${animated.classNames.variants.animating.false} &::before`]: {
            zIndex: 1,
            content: "''",
            width: "100%",
            insetBlockEnd: 0,
            position: "absolute",
            height: themeVars.size.borderRadius[2],
            backgroundColor:
              themeVars.color.background.fill.accent.primary.default,
            borderRadius: themeVars.size.borderRadius[2],
            opacity: 1,
          },
          [`${animated.classNames.variants.animating.true} &::before`]: {
            opacity: 0,
          },
        },
      },
    },
  },
});

export const icon = recipe({
  variants: {
    size: {
      lg: {
        height: themeVars.navigation.icon.lg,
        width: themeVars.navigation.icon.lg,
      },
      md: {
        height: themeVars.navigation.icon.md,
        width: themeVars.navigation.icon.md,
      },
      sm: {
        height: themeVars.navigation.icon.sm,
        width: themeVars.navigation.icon.sm,
      },
    },
  },
});

export type Variants = NonNullable<RecipeVariants<typeof tabClasses>>;
