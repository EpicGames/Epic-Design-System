import React from "react";
import { SideNavItem, type SideNavItemProps } from "./primitives";

export type SideNavButtonProps = Omit<SideNavItemProps<"button">, "as">;

export const SideNavButton = React.forwardRef<
  HTMLButtonElement,
  SideNavButtonProps
>(function SideNavButton(props, ref) {
  return <SideNavItem ref={ref} as="button" type="button" {...props} />;
});
