"use client";

import React from "react";
import type { IconProps } from "@epicgames/eds-react/Icon";
import Text from "../Text";
import { isIcon } from "../internal/isIcon";
import { isCounter } from "../internal/isCounter";
import { overrideProps } from "../internal/overrideProps";

export type SideNavItemContentClasses = {
  iconWrapper: string;
  label: string;
  endAdornmentWrapper: string;
};

type SideNavItemContentProps = {
  icon?: React.ReactElement<IconProps>;
  children: React.ReactNode;
  endAdornment?: React.ReactNode;
  selected: boolean;
  size: "standard" | "narrow";
  classes: SideNavItemContentClasses;
};

/** @internal Shared rendering for icon + label + endAdornment in SideNav items */
export function SideNavItemContent({
  icon,
  children,
  endAdornment,
  selected,
  size,
  classes,
}: SideNavItemContentProps) {
  return (
    <>
      {isIcon(icon) &&
        overrideProps(icon, {
          className: classes.iconWrapper,
        })}
      <Text
        variant={size === "narrow" ? "uiSM" : "uiMD"}
        color={selected ? "primary" : "secondary"}
        className={classes.label}
        noWrap
        overflow="ellipsis"
      >
        {children}
      </Text>
      {endAdornment && (
        <span className={classes.endAdornmentWrapper}>
          {isCounter(endAdornment)
            ? overrideProps(endAdornment, { size: "sm" })
            : endAdornment}
        </span>
      )}
    </>
  );
}
