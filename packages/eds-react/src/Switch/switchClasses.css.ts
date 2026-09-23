import {
  root,
  switchContainer,
  switchElement,
  thumb,
  checkIcon,
  xIcon,
  labelWrapper,
  label,
} from "./Switch.css";

export interface SwitchClasses {
  /** The root wrapper element. */
  root: string;
  /** Size variant classes, applied to the root element. */
  size: {
    lg: string;
    md: string;
    sm: string;
  };
  /** Applied to the root element when the switch has no label. */
  noLabel: string;
  /** The `<label>` row wrapping the switch and its label text. */
  labelWrapper: string;
  /** The element that centres the track within its bounding box. */
  container: string;
  /** The track element — the `<button>` that holds the thumb. */
  track: string;
  /** Size variant classes, applied to the track element. */
  trackSize: {
    lg: string;
    md: string;
    sm: string;
  };
  /** The thumb element. */
  thumb: string;
  /** The check icon, shown when checked and `withIcon` is set. */
  checkIcon: string;
  /** The cross icon, shown when unchecked and `withIcon` is set. */
  xIcon: string;
  /** The label text element. */
  label: string;
}

const rootVariants = root.classNames.variants;
const trackSize = switchElement.classNames.variants.size;

/**
 * Single class names for targeting `Switch` from a consumer's own stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class strings to apply to `className` —
 * including the classes `Switch` composes from `base/Switch`, `Stack`, and
 * `Text` — use `switchConstruction` instead.
 */
export const switchClasses: SwitchClasses = {
  root: root.classNames.base,
  size: {
    lg: rootVariants.size.lg,
    md: rootVariants.size.md,
    sm: rootVariants.size.sm,
  },
  noLabel: rootVariants.noLabel.true,
  labelWrapper,
  container: switchContainer,
  track: switchElement.classNames.base,
  trackSize: {
    lg: trackSize.lg,
    md: trackSize.md,
    sm: trackSize.sm,
  },
  thumb,
  checkIcon,
  xIcon,
  label,
};
