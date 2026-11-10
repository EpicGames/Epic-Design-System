import {
  baseButtonClasses,
  label,
  icon,
  loadingIndicator,
} from "../base/Button/1-Button.css";
import { buttonClass } from "./Button.css";
import { cta } from "./variants/variantCTA.css";
import { solid } from "./variants/variantSolid.css";
import { outline } from "./variants/variantOutline.css";
import { ghost } from "./variants/variantGhost.css";
import { contrast } from "./variants/variantContrast.css";
import { critical } from "./variants/variantCritical.css";
import { criticalGhost } from "./variants/variantCriticalGhost.css";

export interface ButtonClasses {
  /** The root Button element */
  root: string;
  /** Size variant classes */
  size: {
    xl: string;
    lg: string;
    md: string;
    sm: string;
  };
  /** Visual variant classes */
  variant: {
    cta: string;
    solid: string;
    outline: string;
    ghost: string;
    contrast: string;
    critical: string;
    criticalGhost: string;
  };
  /** State classes */
  state: {
    fullWidth: string;
    loading: string;
  };
  /** The label element inside Button */
  label: string;
  /** The icon element inside Button */
  icon: string;
  /** The loading indicator element inside Button */
  loadingIndicator: string;
}

const { size, fullWidth, loading } = baseButtonClasses.classNames.variants;

/**
 * Single class names for targeting `Button` from a consumer's own stylesheets.
 *
 * This object is read by the SCSS extractor (`rollup.config.js`) and published
 * as `@epicgames/eds-react/button-classes.scss`, so it must stay a plain object literal
 * whose leaf values are single class names. The extractor `eval()`s the
 * declaration and interpolates each leaf into SCSS without invoking it, so a
 * callable value here would ship its own source text as a `$var` value with no
 * build error.
 *
 * For the resolved multi-class strings to apply to `className` — including the
 * `size × iconPosition="alone"` compound variants, which no flat map can
 * express — use `buttonConstruction.root()` instead.
 */
export const buttonClasses: ButtonClasses = {
  root: buttonClass,
  size: {
    xl: size.xl,
    lg: size.lg,
    md: size.md,
    sm: size.sm,
  },
  variant: {
    cta,
    solid,
    outline,
    ghost,
    contrast,
    critical,
    criticalGhost,
  },
  state: {
    fullWidth: fullWidth.true,
    loading: loading.true,
  },
  label,
  icon,
  loadingIndicator,
};
