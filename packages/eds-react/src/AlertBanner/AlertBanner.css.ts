import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const alertBannerClasses = recipe({
  base: {
    display: "flex",
    width: "100%",
    boxSizing: "border-box",
    flexWrap: "nowrap",
    gap: themeVars.size.dimension[8],
    padding: `${themeVars.feedback.padding.sm} ${themeVars.size.dimension[40]} ${themeVars.feedback.padding.sm} ${themeVars.size.dimension[40]}`,
    justifyContent: "center",
    alignItems: "flex-start",
    position: "relative",
  },
  variants: {
    status: {
      neutral: {
        backgroundColor: themeVars.color.material[300],
        WebkitBackdropFilter: themeVars.effect.material.blur[75], // needed for safari
        backdropFilter: themeVars.effect.material.blur[75],
      },
      informational: {
        backgroundColor: themeVars.color.background.fill.accent.secondary,
      },
      success: {
        backgroundColor: themeVars.color.background.fill.success.secondary,
      },
      warning: {
        backgroundColor: themeVars.color.background.fill.warning.secondary,
      },
      critical: {
        backgroundColor: themeVars.color.background.fill.critical.secondary,
      },
    },
    sticky: {
      true: {
        position: "sticky",
        insetBlockStart: 0,
      },
    },
  },
});

export const contentContainer = style({
  display: "flex",
  padding: `${themeVars.size.dimension[2]} 0 0 0`,
  gap: themeVars.feedback.gap,
  alignItems: "flex-start",
  flexWrap: "wrap",
});

export const message = style({
  flex: "1 0 0",
  color: themeVars.color.foreground.onAccent.primary,
  fontWeight: themeVars.font.weight.medium,
  selectors: {
    [`${alertBannerClasses.classNames.variants.status.neutral} &`]: {
      color: themeVars.color.foreground.primary,
    },
  },
});

export const iconClasses = recipe({
  base: {},
  variants: {
    iconColor: {
      default: {
        color: themeVars.color.foreground.primary,
      },
      red: {
        color: themeVars.color.foreground.critical,
      },
      pink: {
        color: themeVars.color.palette.pink[400],
      },
      purple: {
        color: themeVars.color.palette.purple[400],
      },
      indigo: {
        color: themeVars.color.palette.indigo[400],
      },
      blue: {
        color: themeVars.color.foreground.accent,
      },
      cyan: {
        color: themeVars.color.palette.cyan[400],
      },
      green: {
        color: themeVars.color.foreground.success,
      },
      lime: {
        color: themeVars.color.palette.lime[400],
      },
      yellow: {
        color: themeVars.color.foreground.warning,
      },
      amber: {
        color: themeVars.color.palette.amber[400],
      },
      orange: {
        color: themeVars.color.palette.orange[400],
      },
      brown: {
        color: themeVars.color.palette.brown[400],
      },
    },
  },
});

export const icon = style({
  selectors: {
    [`${alertBannerClasses.classNames.variants.status.neutral} &`]: {
      color: themeVars.color.foreground.primary,
    },
    [`${alertBannerClasses.classNames.variants.status.informational} &`]: {
      color: themeVars.color.foreground.onAccent.primary,
    },
    [`${alertBannerClasses.classNames.variants.status.success} &`]: {
      color: themeVars.color.foreground.onSuccess.primary,
    },
    [`${alertBannerClasses.classNames.variants.status.warning} &`]: {
      color: themeVars.color.foreground.onWarning.primary,
    },
    [`${alertBannerClasses.classNames.variants.status.critical} &`]: {
      color: themeVars.color.foreground.onCritical.primary,
    },
  },
});

export const link = style({
  lineHeight: themeVars.size.lineHeight[140],
  fontWeight: themeVars.font.weight.medium,
  textDecoration: "underline",
  color: themeVars.color.foreground.onAccent.primary,
  selectors: {
    // `Link` keeps a transparent underline at rest in an equally specific class, so
    // the winner would depend on CSS load order; the root ancestor out-specifies it.
    [`${alertBannerClasses.classNames.base} &`]: {
      textDecorationLine: "underline",
      textDecorationColor: "currentColor",
    },
    [`&:focus-visible`]: {
      outlineColor: themeVars.color.border.focus.inverse,
      textDecoration: "underline",
    },
    [`&:hover`]: {
      color: themeVars.color.foreground.onAccent.primary, // no different color for hover for now
      textDecoration: "underline",
    },
    [`${alertBannerClasses.classNames.variants.status.neutral} &`]: {
      color: themeVars.color.foreground.primary,
    },
    [`${alertBannerClasses.classNames.variants.status.neutral} &:focus-visible`]:
      {
        outlineColor: themeVars.color.border.focus.default,
      },
  },
});

export const buttonContainer = style({
  position: "absolute",
  insetBlockStart: themeVars.feedback.position.xButton,
  insetInlineEnd: themeVars.feedback.position.xButton,
});

export type Variants = NonNullable<RecipeVariants<typeof alertBannerClasses>>;
export type StatusVariants = NonNullable<Variants["status"]>;
export type IconVariants = NonNullable<RecipeVariants<typeof iconClasses>>;
export type IconColorVariants = NonNullable<IconVariants["iconColor"]>;
