import { searchInput, input, searchIcon, clearButton } from "./SearchInput.css";

export interface SearchInputClasses {
  /** The root wrapper element. */
  root: string;
  /** Size variant classes, applied to the root element. */
  size: {
    lg: string;
    md: string;
    sm: string;
  };
  /** Emphasis variant classes, applied to the root element. */
  variant: {
    highEmphasis: string;
    lowEmphasis: string;
  };
  /**
   * The native `<input type="search">`.
   *
   * This is `input`'s own class only. `SearchInput` also applies the reset and
   * typography classes composed into it, which a single class name cannot
   * express and which would be unusable as a selector if it did. Use
   * `searchInputConstruction.input` for the complete value.
   */
  input: string;
  /** The magnifier icon, rendered as `input`'s next sibling. */
  searchIcon: string;
  /** The positioning class applied to the clear button's `className`. */
  clearButton: string;
}

// `input` composes the reset and `uiMD` typography styles, so its exported
// value already holds multiple classes. Vanilla Extract's array composition
// always emits the local rule's own class first, so this is `input`'s own
// class only.
const inputOwnClass = input.split(" ")[0];

const rootVariants = searchInput.classNames.variants;

/**
 * Single class names for targeting `SearchInput` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class strings to apply to `className` —
 * including the reset and typography classes composed into `input` — use
 * `searchInputConstruction` instead.
 */
export const searchInputClasses: SearchInputClasses = {
  root: searchInput.classNames.base,
  size: {
    lg: rootVariants.size.lg,
    md: rootVariants.size.md,
    sm: rootVariants.size.sm,
  },
  variant: {
    highEmphasis: rootVariants.variant.highEmphasis,
    lowEmphasis: rootVariants.variant.lowEmphasis,
  },
  input: inputOwnClass,
  searchIcon,
  clearButton,
};
