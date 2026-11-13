import React from "react";
import { SideNavItem, type SideNavItemProps } from "./primitives";

const sideNavLinkDefaultElement = "a";
type SideNavLinkDefaultElement = typeof sideNavLinkDefaultElement;

export type SideNavLinkProps<
  C extends React.ElementType = SideNavLinkDefaultElement,
> = SideNavItemProps<C>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const SideNavLink: <
  C extends React.ElementType = SideNavLinkDefaultElement,
>(
  props: SideNavLinkProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function SideNavLink<
  C extends React.ElementType = SideNavLinkDefaultElement,
>(
  { as, ...props }: SideNavLinkProps<C>,
  ref: React.ComponentPropsWithRef<C>["ref"]
) {
  return (
    <SideNavItem
      ref={ref}
      as={(as || sideNavLinkDefaultElement) as C}
      {...(props as SideNavItemProps<C>)}
    />
  );
});
