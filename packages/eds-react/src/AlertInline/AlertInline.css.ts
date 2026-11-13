import { recipe } from "@vanilla-extract/recipes";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const alertInlineClasses = recipe({
  base: {
    display: "flex",
    width: "100%",
    boxSizing: "border-box",
    flexDirection: "row",
    flexWrap: "nowrap",
    gap: themeVars.feedback.gap,
    padding: themeVars.feedback.padding.common,
    borderRadius: themeVars.feedback.radius.object.lg,
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  variants: {
    status: {
      informational: {},
      success: {},
      warning: {},
      critical: {},
    },
    emphasis: {
      low: {
        borderWidth: themeVars.size.borderWidth.ui.sm,
        borderStyle: "solid",
      },
      high: {},
    },
  },
  compoundVariants: [
    // Low-emphasis status compound variants.
    //
    // The base palette-alpha token values stay in place so the Launcher CEF
    // runtime (which does not parse CSS `color-mix()`, see the workaround in
    // `theme/internalTokens.css.ts`) still renders the dark-mode-tuned border
    // and tint. Browsers that support `color-mix()` (Chrome 111+, Firefox 113+,
    // Safari 16.2+) get a theme-aware override derived from the same status
    // foreground token used by the icon in the same variant, fixing
    // WCAG 1.4.11 non-text contrast under `lightModeClass`.
    {
      variants: { emphasis: "low", status: "informational" },
      style: {
        borderColor: themeVars.color.transparent.paletteAlpha.blue["040"],
        backgroundColor: themeVars.color.transparent.paletteAlpha.blue["010"],
        "@supports": {
          "(color: color-mix(in srgb, red, blue))": {
            borderColor: `color-mix(in srgb, ${themeVars.color.foreground.accent} 50%, transparent)`,
            backgroundColor: `color-mix(in srgb, ${themeVars.color.foreground.accent} 8%, transparent)`,
          },
        },
      },
    },
    {
      variants: { emphasis: "low", status: "success" },
      style: {
        borderColor: themeVars.color.transparent.paletteAlpha.green["040"],
        backgroundColor: themeVars.color.transparent.paletteAlpha.green["010"],
        "@supports": {
          "(color: color-mix(in srgb, red, blue))": {
            borderColor: `color-mix(in srgb, ${themeVars.color.foreground.success} 50%, transparent)`,
            backgroundColor: `color-mix(in srgb, ${themeVars.color.foreground.success} 8%, transparent)`,
          },
        },
      },
    },
    {
      variants: { emphasis: "low", status: "warning" },
      style: {
        borderColor: themeVars.color.transparent.paletteAlpha.yellow["040"],
        backgroundColor: themeVars.color.transparent.paletteAlpha.yellow["010"],
        "@supports": {
          "(color: color-mix(in srgb, red, blue))": {
            borderColor: `color-mix(in srgb, ${themeVars.color.foreground.warning} 50%, transparent)`,
            backgroundColor: `color-mix(in srgb, ${themeVars.color.foreground.warning} 8%, transparent)`,
          },
        },
      },
    },
    {
      variants: { emphasis: "low", status: "critical" },
      style: {
        borderColor: themeVars.color.transparent.paletteAlpha.red["040"],
        backgroundColor: themeVars.color.transparent.paletteAlpha.red["010"],
        "@supports": {
          "(color: color-mix(in srgb, red, blue))": {
            borderColor: `color-mix(in srgb, ${themeVars.color.foreground.critical} 50%, transparent)`,
            backgroundColor: `color-mix(in srgb, ${themeVars.color.foreground.critical} 8%, transparent)`,
          },
        },
      },
    },
    {
      variants: { emphasis: "high", status: "informational" },
      style: {
        backgroundColor: themeVars.color.background.fill.accent.secondary,
      },
    },
    {
      variants: { emphasis: "high", status: "success" },
      style: {
        backgroundColor: themeVars.color.background.fill.success.secondary,
      },
    },
    {
      variants: { emphasis: "high", status: "warning" },
      style: {
        backgroundColor: themeVars.color.background.fill.warning.secondary,
      },
    },
    {
      variants: { emphasis: "high", status: "critical" },
      style: {
        backgroundColor: themeVars.color.background.fill.critical.secondary,
      },
    },
  ],
});

export const contentContainer = style({
  display: "flex",
  flexDirection: "column",
  flex: "1 0 0",
  // Cap the reading column for comfortable line length. The alert box stays
  // full-width; long messages wrap at ~90 characters, leaving intentional
  // trailing empty space. Content is never truncated.
  maxWidth: "90ch",
});

export const titleContainer = style({
  display: "flex",
  padding: `${themeVars.feedback.padding.title} 0`,
  alignItems: "flex-start",
  alignSelf: "stretch",
});

export const title = style({
  flex: "1 1 0",
  selectors: {
    [`${alertInlineClasses.classNames.variants.emphasis.low} &`]: {
      color: themeVars.color.foreground.primary,
    },
    [`${alertInlineClasses.classNames.variants.status.informational}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onAccent.primary,
      },
    [`${alertInlineClasses.classNames.variants.status.success}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onSuccess.primary,
      },
    [`${alertInlineClasses.classNames.variants.status.warning}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onWarning.primary,
      },
    [`${alertInlineClasses.classNames.variants.status.critical}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onCritical.primary,
      },
  },
});

export const messageContainer = style({
  display: "flex",
  padding: `${themeVars.feedback.padding.message} 0`,
  alignItems: "flex-start",
  alignSelf: "stretch",
});

export const message = style({
  flex: "1 0 0",
  selectors: {
    [`${alertInlineClasses.classNames.variants.emphasis.low} &`]: {
      color: themeVars.color.foreground.primary,
    },
    [`${alertInlineClasses.classNames.variants.status.informational}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onAccent.primary,
      },
    [`${alertInlineClasses.classNames.variants.status.success}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onSuccess.primary,
      },
    [`${alertInlineClasses.classNames.variants.status.warning}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onWarning.primary,
      },
    [`${alertInlineClasses.classNames.variants.status.critical}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onCritical.primary,
      },
  },
});

export const icon = style({
  selectors: {
    [`${alertInlineClasses.classNames.variants.status.informational}.${alertInlineClasses.classNames.variants.emphasis.low} &`]:
      {
        color: themeVars.color.foreground.accent,
      },
    [`${alertInlineClasses.classNames.variants.status.success}.${alertInlineClasses.classNames.variants.emphasis.low} &`]:
      {
        color: themeVars.color.foreground.success,
      },
    [`${alertInlineClasses.classNames.variants.status.warning}.${alertInlineClasses.classNames.variants.emphasis.low} &`]:
      {
        color: themeVars.color.foreground.warning,
      },
    [`${alertInlineClasses.classNames.variants.status.critical}.${alertInlineClasses.classNames.variants.emphasis.low} &`]:
      {
        color: themeVars.color.foreground.critical,
      },
    [`${alertInlineClasses.classNames.variants.status.informational}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onAccent.primary,
      },
    [`${alertInlineClasses.classNames.variants.status.success}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onSuccess.primary,
      },
    [`${alertInlineClasses.classNames.variants.status.warning}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onWarning.primary,
      },
    [`${alertInlineClasses.classNames.variants.status.critical}.${alertInlineClasses.classNames.variants.emphasis.high} &`]:
      {
        color: themeVars.color.foreground.onCritical.primary,
      },
  },
});

export const linkContainer = style({
  padding: `${themeVars.feedback.padding.sm} 0 0 0`,
  display: "flex",
  alignItems: "flex-start",
  alignSelf: "stretch",
  flexWrap: "wrap",
  gap: themeVars.feedback.gap,
});

export const link = style({
  lineHeight: themeVars.size.lineHeight[140],
  fontWeight: themeVars.font.weight.regular,
  textDecoration: "underline",
  selectors: {
    // `Link` keeps a transparent underline at rest in an equally specific class, so
    // the winner would depend on CSS load order; the root ancestor out-specifies it.
    [`${alertInlineClasses.classNames.base} &`]: {
      textDecorationLine: "underline",
      textDecorationColor: "currentColor",
    },
    [`&:hover`]: {
      textDecoration: "underline",
    },
    [`&:focus-visible`]: {
      textDecoration: "underline",
    },
    [`${alertInlineClasses.classNames.variants.emphasis.low} &`]: {
      color: themeVars.color.foreground.primary,
    },
    [`${alertInlineClasses.classNames.variants.emphasis.high} &`]: {
      color: themeVars.color.foreground.inverse,
    },
    [`${alertInlineClasses.classNames.variants.emphasis.high} &:focus-visible`]:
      {
        outlineColor: themeVars.color.border.focus.inverse,
      },
  },
});

export const buttonContainer = style({
  padding: themeVars.size.dimension[2],
  // Keep the dismiss button at the trailing edge of the full-width box even
  // when the reading column is capped at 90ch (auto inline-start margin
  // absorbs the trailing dead space).
  marginInlineStart: "auto",
});

type Variants = NonNullable<RecipeVariants<typeof alertInlineClasses>>;
export type StatusVariants = NonNullable<Variants["status"]>;
export type EmphasisVariants = NonNullable<Variants["emphasis"]>;
