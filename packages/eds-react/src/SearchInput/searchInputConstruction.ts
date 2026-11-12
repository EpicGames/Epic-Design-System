// SearchInput composes no other published component's construction: the
// clear button is a separate `XButton` element with its own contract
// (`@epicgames/eds-react/classes/XButton`), reached by JSDoc reference below rather
// than by importing `xButtonConstruction` here (its slots are already
// published, so this change's "sub-component with its own contract" rule
// says to point at it and stop, not duplicate it). `./SearchInput.css` is
// therefore this construction's only import, so there is no cascade tie
// between two imports to arbitrate here, unlike a construction that composes
// a sibling directory's construction.
import {
  searchInput,
  input,
  searchIcon,
  clearButton,
  type Variants,
} from "./SearchInput.css";

export type { Variants };

export type SearchInputRootVariants = {
  /** @default "md" */
  size?: Variants["size"];
  /** @default "highEmphasis" */
  variant?: Variants["variant"];
};

/**
 * `SearchInput`'s own classes. `SearchInput.tsx` applies these rather than
 * the construction's slots directly, matching every other component's
 * convention.
 */
export const searchInputOwnClasses = {
  root: ({
    size = "md",
    variant = "highEmphasis",
  }: SearchInputRootVariants = {}) => searchInput({ size, variant }),
  input,
  searchIcon,
  clearButton,
};

export interface SearchInputConstruction {
  /** Complete class string for the root wrapper element. */
  root: (variants?: SearchInputRootVariants) => string;
  /** Complete class string for the native `<input type="search">`. */
  input: string;
  /** The magnifier icon, rendered as `input`'s next sibling. */
  searchIcon: string;
  /**
   * The positioning class applied directly to the clear button's `className`.
   * This is only `SearchInput`'s own class for that element — the button's
   * visual styling comes from `XButton`'s own root class, composed onto the
   * same element by `XButton` itself. See `@epicgames/eds-react/classes/XButton` for
   * that construction; `SearchInput` renders it with `variant="solid"`,
   * `size="xs"`.
   */
  clearButton: string;
}

/**
 * `root` returns a multi-class string — apply it to `className`, never use
 * it as a CSS selector. Use `searchInputClasses` for selector-safe single
 * class names.
 *
 * ## DOM requirements
 *
 * - `input`, `searchIcon`, and `clearButton` must all be rendered as
 *   descendants of the `root` element: their per-size padding, per-size icon
 *   dimensions, and per-variant border colour all come from descendant
 *   selectors keyed on `root`'s resolved size/variant classes.
 * - `searchIcon` must be `input`'s next rendered sibling — the disabled icon
 *   colour is an adjacent-sibling selector, `input:disabled + searchIcon`, not
 *   a descendant one.
 * - The clear button (`XButton`, `variant="solid"`, `size="xs"`) is present in
 *   the DOM only while the field holds a value; an empty field has no element
 *   carrying `clearButton`.
 *
 * ## ARIA
 *
 * - `input` has no associated `<label>` element. The `label` prop is rendered
 *   only as `input`'s `placeholder` attribute.
 * - The clear button renders no visible label — an icon only — so its
 *   accessible name comes entirely from `aria-label`. `SearchInput` sources
 *   that from `useLocalization`'s `clearLabel`; a consumer reproducing the
 *   button outside `SearchInput` must supply an `aria-label` themselves or it
 *   is unnamed.
 *
 * ## Runtime-set attributes
 *
 * - `disabled`, `required`, and `value` on `input`, managed natively by React.
 * - The clear button's disabled visual state is entirely
 *   `data-disabled="true"`-driven, per `@epicgames/eds-react/classes/XButton`'s
 *   contract — its stylesheet's disabled and hover selectors never match
 *   `:disabled`. `SearchInput` passes its own `disabled` prop through to both
 *   `input`'s native `disabled` attribute and the clear button's
 *   `data-disabled`; a consumer wiring up the clear button by hand must set
 *   `data-disabled="true"` for the disabled styling to apply, since the native
 *   attribute alone has no effect on it.
 *
 * ## Inline CSS custom properties
 *
 * None.
 */
export const searchInputConstruction: SearchInputConstruction = {
  root: variants => searchInputOwnClasses.root(variants),
  input: searchInputOwnClasses.input,
  searchIcon: searchInputOwnClasses.searchIcon,
  clearButton: searchInputOwnClasses.clearButton,
};
