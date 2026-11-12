import { cx } from "classix";
// `Tab`'s label typography reads `Text`'s raw `ui{LG,MD,SM}` classes directly
// rather than composing `textConstruction.root` — that call forces a `color`
// variant that would tie against `tabClasses`'s own state-driven text colour
// (default/hover/selected/disabled/`data-state`), and it would also pull in
// `textClasses`'s base reset styles, which `Tab` does not use.
import { uiLG, uiMD, uiSM } from "../Text/variant-styles/ui.css";
import { iconConstruction } from "../Icon/iconConstruction";
import { tabClasses, icon, type Variants } from "./Tab.css";

export type { Variants };

export type TabRootVariants = {
  /** @default "md" */
  size?: NonNullable<Variants["size"]>;
  /** Whether this is the currently selected tab. @default false */
  selected?: boolean;
};

const uiTextClass: Record<NonNullable<Variants["size"]>, string> = {
  lg: uiLG,
  md: uiMD,
  sm: uiSM,
};

/**
 * `Tab`'s own classes. `Tab` composes no lower layer's construction — its
 * label typography comes from `Text`'s raw variant classes instead (see the
 * import comment above) — so `root` here is identical to
 * `tabConstruction.root`. `Tab.tsx` applies this rather than the
 * construction's slots, matching every other component's convention.
 */
export const tabOwnClasses = {
  root: ({ size = "md", selected }: TabRootVariants = {}) =>
    cx(tabClasses({ size, selected }), uiTextClass[size]),
  icon: ({ size = "md" }: Pick<TabRootVariants, "size"> = {}) => icon({ size }),
};

export interface TabConstruction {
  /**
   * Complete class string for the root element.
   *
   * Returns a multi-class string — apply it to `className`, never use it as a
   * CSS selector. Use `tabClasses` for selector-safe single class names.
   */
  root: (variants?: TabRootVariants) => string;
  /**
   * Complete class string for the icon element. Composes `Icon`'s own root
   * class at its default `color` — `Tab.tsx` never overrides it. Sets fixed
   * per-`size` dimensions directly, so `Icon`'s own `iconConstruction.vars.size`
   * plays no part here and has no equivalent to surface.
   */
  icon: (variants?: Pick<TabRootVariants, "size">) => string;
}

/**
 * ## DOM requirements
 *
 * - The icon, when present, must be a real descendant of the root: its
 *   per-`size` dimensions come from a descendant selector on the root.
 * - Rendered with a non-`<button>` `as` element, the root needs
 *   `line-height` centering that only applies via a `:not(button)` selector
 *   — reproduced automatically as long as the root is not a `<button>`.
 * - The active-tab underline is a `::before` pseudo-element on the root, not
 *   a real child — it needs no slot of its own, but see `Tabs`'
 *   `@epicgames/eds-react/classes/Tabs` contract for the animated indicator it is
 *   paired with.
 *
 * ## ARIA
 *
 * - `Tab.tsx` sets `role="tab"` on itself only when it renders without a
 *   `content` panel — gated on the `content` prop the `Tab` instance itself
 *   receives. `Tabs.tsx` always strips `content` before cloning each `Tab`,
 *   in both modes, so a `Tab` rendered through `Tabs` always self-supplies
 *   `role="tab"`; in content mode, Radix's `Tabs.Trigger` (`asChild`) also
 *   sets `role="tab"` on the same element, and the two agree — but a
 *   reimplementation that omits `Tab`'s own role in content mode, expecting
 *   the container alone to supply it, ships without one if its own container
 *   doesn't inject it.
 * - `aria-selected` is set by `Tab.tsx` directly only when it renders without
 *   a `content` panel — `Tabs.tsx` withholds it from the clone whenever the
 *   group has any `content`, leaving Radix's `Tabs.Trigger` merge as the sole
 *   source in that mode.
 * - `aria-disabled` is always set by `Tab.tsx` directly, in both modes.
 *
 * ## Runtime-set attributes
 *
 * - `data-state="active" | "inactive"` — set by Radix's `Tabs.Trigger` only
 *   when `Tabs` renders tab panels. It layers extra hover/active colour
 *   rules on top of the `selected` variant (`&[data-state='active']:hover`,
 *   `&[data-state='active']:active`). Outside that mode there is no
 *   `data-state` attribute, and the `selected` variant alone governs colour
 *   — there is no class equivalent for the `data-state`-gated rules, so a
 *   reimplementation of content-mode `Tabs` must set this attribute to match.
 * - `tabindex="-1"` when disabled; otherwise whatever `tabIndex` was passed
 *   through. No class equivalent.
 *
 * ## Inline CSS custom properties
 *
 * None.
 */
export const tabConstruction: TabConstruction = {
  root: variants => tabOwnClasses.root(variants),
  // `Tab.tsx` passes `tabOwnClasses.icon` into the real `Icon`'s `className`
  // prop, and `Icon` appends it after its own root class — so that order is
  // reproduced here too, for this slot to match the rendered element exactly.
  icon: variants => cx(iconConstruction.root(), tabOwnClasses.icon(variants)),
};
