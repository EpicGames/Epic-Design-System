import React from "react";
import { Icon, type IconProps } from "../Icon";

export const createIcon = (
  path: React.ReactNode,
  displayName: string,
  defaultProps?: Partial<IconProps>
) => {
  const IconComponent = React.forwardRef<SVGSVGElement, IconProps>(
    ({ children, ...props }, ref) => (
      <Icon {...defaultProps} {...props} ref={ref}>
        {path}
        {children}
      </Icon>
    )
  );

  IconComponent.displayName = displayName;

  return IconComponent;
};
