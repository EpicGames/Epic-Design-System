"use client";

import React from "react";
import { type Props } from "../internal/htmlProps";
import usePagination, {
  type UsePaginationItem,
} from "../internal/usePagination";
import { useLocalization } from "../internal/useLocalization";
import { PaginationItem } from "./PaginationItem";
import * as styles from "./Pagination.css";

export type PaginationProps = Omit<
  Props<
    "div",
    {
      /**
       * Number of always visible pages at the beginning and end.
       * @default 1
       */
      boundaryCount?: number;
      /**
       * Number of always visible pages before and after the current page.
       * @default 1
       */
      siblingCount?: number;
      /** Disable whole component. */
      disabled?: boolean;
      /** Total number of pages. */
      count: number;
      /** Current page in controlled mode. */
      page?: number;
      /** Initial page in uncontrolled mode. */
      defaultPage?: number;
      /** Handler for page number click. */
      onChange?: (
        newPage: number,
        event: React.MouseEvent<HTMLButtonElement>
      ) => void;
      /** Size.
       * @default "md"
       */
      size?: "md" | "sm";
      /** Label for next page arrow button (like "Go to next page"). */
      nextPageLabel?: string;
      /** Label for prev page arrow button (like "Go to previous page"). */
      prevPageLabel?: string;
      /** Label for going to x page (like "Go to page"). */
      goToPageLabel?: string;
      /** Custom renderer for the items. */
      renderItem?: (
        props: UsePaginationItem & {
          size: PaginationProps["size"];
          nextPageLabel?: string;
          prevPageLabel?: string;
          goToPageLabel?: string;
        }
      ) => React.ReactNode;
    }
  >,
  "children"
>;

export const Pagination = React.forwardRef<HTMLDivElement, PaginationProps>(
  function Pagination(props: PaginationProps, ref: typeof props.ref) {
    const {
      boundaryCount = 1,
      className,
      count,
      defaultPage,
      disabled,
      onChange,
      page,
      siblingCount = 1,
      size = "md",
      // We don't want these in rootProps
      goToPageLabel: _goToPageLabel,
      prevPageLabel: _prevPageLabel,
      nextPageLabel: _nextPageLabel,
      renderItem = props => <PaginationItem {...props} />,
      ...rootProps
    } = props;
    const { items } = usePagination({
      boundaryCount,
      count,
      defaultPage,
      disabled,
      onChange,
      page,
      siblingCount,
    });
    const { prevPageLabel, nextPageLabel, goToPageLabel } = useLocalization(
      "Pagination",
      props
    );
    return (
      <nav className={className} ref={ref} {...rootProps}>
        <ul className={styles.list}>
          {items.map((itemProps, index) => (
            <li key={index}>
              {renderItem({
                ...itemProps,
                size,
                goToPageLabel: `${goToPageLabel} ${itemProps.page}`,
                prevPageLabel,
                nextPageLabel,
              })}
            </li>
          ))}
        </ul>
      </nav>
    );
  }
);
