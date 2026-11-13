"use client";

import React from "react";
import { cx } from "classix";
import { useDirection } from "../internal/useDirection";
import { type LinkProps, Link } from "../base/Link";
import { UiChevronLeftIcon } from "../internal/ChevronLeftIcon";
import { UiChevronRightIcon } from "../internal/ChevronRightIcon";
import { useBreadcrumbs } from "./BreadcrumbsContext";
import * as styles from "./BreadcrumbItem.css";

type DefaultElement = "a";

type BreadcrumbItemOwnProps = {
  /**
   * Whether the link is disabled.
   * @default false
   */
  disabled?: boolean;
};

export type BreadcrumbItemProps<C extends React.ElementType = DefaultElement> =
  LinkProps<C> & BreadcrumbItemOwnProps;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const BreadcrumbItem: <C extends React.ElementType = DefaultElement>(
  props: BreadcrumbItemProps<C>
) => React.ReactElement | null = React.forwardRef(function BreadcrumbItem<
  C extends React.ElementType = DefaultElement,
>(
  {
    children,
    className,
    disabled = false,
    onClick,
    ...props
  }: BreadcrumbItemProps<C>,
  ref: typeof props.ref
) {
  const { variant, size, underlined } = useBreadcrumbs();
  const direction = useDirection();

  const Icon = direction === "rtl" ? UiChevronLeftIcon : UiChevronRightIcon;

  return (
    <li className={styles.root}>
      <Link
        {...(props as LinkProps<C>)}
        ref={ref}
        className={cx(
          styles.link({
            variant,
            size,
            underlined,
            disabled,
          }),
          className
        )}
        aria-disabled={disabled}
        onClick={(event: React.MouseEvent<C>) => {
          if (disabled) event.preventDefault();
          // eslint-disable-next-line @typescript-eslint/no-unsafe-call
          onClick?.(event);
        }}
        tabIndex={disabled ? -1 : undefined}
      >
        {children}
      </Link>
      <Icon className={styles.icon} aria-hidden />
    </li>
  );
});
