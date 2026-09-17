type OtherTypes = null | boolean;

/**
 * Utility type to restrict children to specific component props types.
 *
 * While TypeScript's JSX transform has limitations in enforcing component types at compile time,
 * this type provides:
 * - IDE autocomplete for the correct props
 * - Documentation of the intended child component
 * - Type hints that improve code clarity
 *
 * Components using this type should also implement runtime validation in development
 * to provide helpful error messages when incorrect children are passed.
 *
 * @example
 * ```tsx
 * import { type RestrictedChildren } from "../internal/restrictedChildren";
 * import { MenuItem, type MenuItemProps } from "./MenuItem";
 *
 * type MenuSectionProps = {
 *   // Only MenuItem components should be children
 *   children: RestrictedChildren<MenuItemProps>;
 * };
 * ```
 */
export type RestrictedChildren<ChildrenProps extends object> =
  | React.ReactElement<ChildrenProps>
  | OtherTypes
  | (React.ReactElement<ChildrenProps> | OtherTypes)[];
