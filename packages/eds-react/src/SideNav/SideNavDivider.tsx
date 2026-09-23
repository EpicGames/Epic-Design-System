"use client";

import React from "react";
import { Divider, type DividerProps } from "../Divider";

export const SideNavDivider = React.forwardRef<
  HTMLDivElement,
  Omit<DividerProps, "vertical">
>(function SideNavDivider({ className, ...rootProps }, ref) {
  return <Divider ref={ref} className={className} {...rootProps} />;
});
