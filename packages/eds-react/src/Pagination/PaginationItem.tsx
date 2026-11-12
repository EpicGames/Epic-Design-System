"use client";

import React from "react";
import { cx } from "classix";
import ChevronLeftIcon from "@epicgames/eds-react/icons/ChevronLeftIcon";
import ChevronRightIcon from "@epicgames/eds-react/icons/ChevronRightIcon";
import { type PolymorphicProps } from "../internal/htmlProps";
import {
  noInlineLink,
  paginationItemForIconAlignment,
} from "../internal/specialCases.css";
import { Text } from "../Text";
import { Button, type ButtonProps } from "../Button";
import { themeVars } from "../theme/themeVars.css";
import type { Variants } from "./PaginationItem.css";
import * as styles from "./PaginationItem.css";

const defaultElement = "button";
type DefaultElement = typeof defaultElement;

type PaginationItemOwnProps = {
  /** Selected. */
  selected?: boolean;
  /** Page number. */
  page: number | null;
  /**
   * Size.
   * @default "md"
   */
  size?: Variants["size"];
  /** Type. */
  type: Variants["type"];
  /** Disabled. */
  disabled?: boolean;
  /** Label for next page arrow button (like "Go to next page"). */
  nextPageLabel?: string;
  /** Label for prev page arrow button (like "Go to previous page"). */
  prevPageLabel?: string;
  /** Label for going to this page (like "Go to page 1"). */
  goToPageLabel?: string;
};

export type PaginationItemProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<C, PaginationItemOwnProps>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const PaginationItem: <C extends React.ElementType = DefaultElement>(
  props: PaginationItemProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function PaginationItem<
  C extends React.ElementType = DefaultElement,
>(
  {
    as,
    children,
    className,
    disabled,
    goToPageLabel,
    nextPageLabel,
    page,
    prevPageLabel,
    selected,
    size,
    type,
    ...rootProps
  }: PaginationItemProps<C>,
  ref: typeof rootProps.ref
) {
  switch (type) {
    case "start-ellipsis":
    case "end-ellipsis":
      // eslint-disable-next-line no-case-declarations
      const Component = as || "div";
      return (
        <Component
          className={cx(
            styles.root({
              selected: !!selected,
              size,
              type,
              disabled: !!disabled,
            }),
            noInlineLink,
            paginationItemForIconAlignment,
            className
          )}
          {...rootProps}
        >
          {children || <Text variant="uiMD">…</Text>}
        </Component>
      );
    case "page":
      return (
        <Button
          as={as || defaultElement}
          aria-label={goToPageLabel}
          aria-current={selected ? "page" : undefined}
          size={size === "md" ? "lg" : "md"}
          className={cx(
            styles.root({
              selected: !!selected,
              disabled: !!disabled,
              size,
              type,
            }),
            noInlineLink,
            paginationItemForIconAlignment,
            className
          )}
          disabled={disabled}
          variant="ghost"
          ref={ref}
          {...(rootProps as ButtonProps<C>)}
        >
          {children || page}
        </Button>
      );
    case "previous":
      return (
        <Button
          as={as || defaultElement}
          aria-label={prevPageLabel}
          variant="ghost"
          size={size === "md" ? "lg" : "md"}
          className={cx(
            styles.root({ selected: !!selected, size, type }),
            noInlineLink,
            paginationItemForIconAlignment,
            className
          )}
          disabled={disabled}
          icon={
            <ChevronLeftIcon
              _sizeVar={
                size === "md"
                  ? themeVars.action.adornment["4xl"]
                  : themeVars.action.adornment["3xl"]
              }
            />
          }
          {...(rootProps as ButtonProps<C>)}
        >
          {children}
        </Button>
      );
    case "next":
      return (
        <Button
          as={as || defaultElement}
          aria-label={nextPageLabel}
          variant="ghost"
          size={size === "md" ? "lg" : "md"}
          className={cx(
            styles.root({ selected: !!selected, size, type }),
            noInlineLink,
            paginationItemForIconAlignment,
            className
          )}
          disabled={disabled}
          icon={
            <ChevronRightIcon
              _sizeVar={
                size === "md"
                  ? themeVars.action.adornment["4xl"]
                  : themeVars.action.adornment["3xl"]
              }
            />
          }
          {...(rootProps as ButtonProps<C>)}
        >
          {children}
        </Button>
      );
    default: // The hook supports different icons for first and last page also (with related hook props) but designs don't.
      return null;
  }
});
