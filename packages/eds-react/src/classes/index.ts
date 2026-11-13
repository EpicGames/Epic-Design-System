/**
 * Render-path class contracts, importable without pulling in a React component.
 *
 * Each component ships two artifacts, because applying and targeting need
 * different shapes:
 *
 * - `<component>Construction`, resolved class strings to put on `className`.
 *   Slots are flat strings, or callables taking the variant object when the
 *   underlying style is a recipe. Callables return **multi-class** strings, so
 *   they must never be used as CSS selectors. Every slot value is complete: it
 *   already includes the classes the component composes from lower layers, and
 *   any reset styles composed into a recipe's base.
 * - `<component>Classes`, a single class name per slot, safe to use as a CSS
 *   selector from your own stylesheets. Where a recipe composes other styles
 *   into its base, the flat value carries only the recipe's own class; the slot's
 *   JSDoc says so and points at the construction.
 *
 * Prefer the per-component subpath (`@epicgames/eds-react/classes/Switch`) over this
 * barrel, so you import only the stylesheet you need.
 *
 * ## Reproducing an element
 *
 * Class names alone are not sufficient. Each construction's JSDoc states the
 * requirements the classes cannot carry:
 *
 * - **DOM requirements**, which nesting relationships are load-bearing, since
 *   descendant and `:has()` selectors read the real tree.
 * - **ARIA**, the roles, states, and relationships the component sets.
 * - **Runtime-set attributes**, `data-*` and native attributes that styling
 *   depends on and that have no class equivalent, so you must set them yourself.
 * - **Inline CSS custom properties**, the `var(--name)` references the styles
 *   read. The contract exports names; the values are yours to assign.
 *
 * For the markup itself, read the component's own render file, it applies these
 * same slots, enforced by the `restrict-raw-css-imports` lint rule.
 *
 * Theme and density are **not** covered: they come from `EDSProvider`, which has
 * no class-based equivalent yet.
 */
export * from "./Accordion";
export * from "./AccordionGroup";
export * from "./AlertInline";
export * from "./Button";
export * from "./Checkbox";
export * from "./Counter";
export * from "./Divider";
export * from "./Icon";
export * from "./IconButton";
export * from "./Label";
export * from "./Link";
export * from "./ProgressIndicator";
export * from "./Radio";
export * from "./RadioGroup";
export * from "./SearchInput";
export * from "./Stack";
export * from "./Switch";
export * from "./Tab";
export * from "./Tabs";
export * from "./Tag";
export * from "./Text";
export * from "./TextField";
export * from "./Tooltip";
export * from "./VisuallyHidden";
export * from "./XButton";
