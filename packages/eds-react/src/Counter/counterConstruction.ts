import { counterClasses, rootContainer, type Variants } from "./Counter.css";

export type { Variants };

export type CounterRootVariants = {
  /**
   * Variant.
   * @default "primary"
   */
  variant?: Variants["variant"];
  /** @default "md" */
  size?: Variants["size"];
  /** Renders a box-shadow. Has no dedicated `false` style — omitting it is equivalent. */
  shadow?: Variants["shadow"];
  /**
   * Renders as a dot with no visible value.
   * @default false
   */
  dot?: Variants["dot"];
};

/**
 * `Counter`'s own classes. `Counter` composes no other layer, so these are
 * identical to `counterConstruction`'s slots; `Counter.tsx` applies these
 * directly per the standing convention that `*OwnClasses` is what a
 * component's own render file uses.
 */
export const counterOwnClasses = {
  root: ({
    variant = "primary",
    size = "md",
    shadow,
    dot = false,
  }: CounterRootVariants = {}) =>
    counterClasses({ variant, size, shadow, dot }),
  rootContainer,
};

export interface CounterConstruction {
  /**
   * Complete class string for the counter badge element.
   *
   * Returns a multi-class string — apply it to `className`, never use it as a
   * CSS selector. Use `counterClasses` for selector-safe single class names.
   */
  root: (variants?: CounterRootVariants) => string;
  /**
   * The element wrapping the badge and the child it is positioned against.
   * Present only when `Counter` is given `children` to badge.
   */
  rootContainer: string;
}

/**
 * ## DOM requirements
 *
 * - `rootContainer` must be the badge's parent for the badge to be
 *   positioned relative to its sibling: the recipe keys the badge's
 *   `position: absolute` off being a descendant of `rootContainer`. Without a
 *   badged child, the badge is a plain in-flow element and `rootContainer` is
 *   omitted entirely.
 * - When `dot` is set, the badge's only content must be a `VisuallyHidden`
 *   element (`@epicgames/eds-react/classes/VisuallyHidden`) holding the dot's label,
 *   carrying no class of `Counter`'s own — a dot badge renders no visible
 *   value text, so that element is what gives it an accessible name.
 *
 * ## ARIA
 *
 * None. The badge carries no role or `aria-*` attribute of its own; for the
 * `dot` case its accessible name comes entirely from the visually-hidden text
 * described above.
 *
 * ## Runtime-set attributes
 *
 * None.
 *
 * ## Inline CSS custom properties
 *
 * None.
 *
 * ## Not covered
 *
 * The badge's on-screen offset relative to its `children` — the default
 * top-right inset, or a `calculatePosition` override — is computed from the
 * child's measured bounding box and applied as inline `inset*`/`top`/`left`
 * styles, not a class or custom property. `rootContainer`'s descendant
 * selector only makes the badge positionable; the offset values themselves
 * have nothing to publish.
 */
export const counterConstruction: CounterConstruction = {
  root: variants => counterOwnClasses.root(variants),
  rootContainer: counterOwnClasses.rootContainer,
};
