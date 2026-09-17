"use client";

import React from "react";
import { cx } from "classix";
import {
  MenuSection as BaseMenuSection,
  Header,
  type MenuSectionProps as BaseMenuSectionProps,
} from "react-aria-components";
import { Text } from "../Text";
import { DevConsole } from "../internal/devConsole";
import { type RestrictedChildren } from "../internal/restrictedChildren";
import { isMenuItem } from "../internal/isMenuItem";
import { getInvalidChildErrorMessage } from "../internal/getInvalidChildErrorMessage";
import { useMenuSize } from "./MenuSizeContext";
import { type MenuItemProps } from "./MenuItem";
import * as styles from "./Menu.css";

const logger = new DevConsole("MenuSection");

export type MenuSectionProps = Omit<
  BaseMenuSectionProps<object>,
  "children" | "id" | "items" | "value"
> & {
  /** Optional section header text */
  header?: string;
  /**
   * Menu items in this section.
   *
   * **Important:** Only `MenuItem` components should be direct children of `MenuSection`.
   * Passing other component types will cause runtime errors.
   */
  children: RestrictedChildren<MenuItemProps>;
  /** Optional className for the section */
  className?: string;
};

/**
 * Groups menu items under an optional section header.
 *
 * **Important:** Only `MenuItem` components should be direct children of `MenuSection`.
 */
export const MenuSection: React.FC<MenuSectionProps> = function MenuSection({
  header,
  children,
  className,
  ...props
}) {
  const size = useMenuSize();

  // Runtime validation in development
  if (process.env.NODE_ENV !== "production") {
    React.Children.forEach(children, child => {
      if (!isMenuItem(child)) {
        logger.error(
          getInvalidChildErrorMessage(child, "MenuItem", "MenuSection")
        );
      }
    });
  }

  return (
    <BaseMenuSection
      {...props}
      className={cx(styles.menuSection({ size, fieldBased: false }), className)}
    >
      {header && (
        <Header className={styles.menuSectionHeader}>
          <Text variant="eyebrowSM" color="secondary">
            {header}
          </Text>
        </Header>
      )}
      {children}
    </BaseMenuSection>
  );
};
