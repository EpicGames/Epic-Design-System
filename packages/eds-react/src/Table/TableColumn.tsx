"use client";

import React, { useId } from "react";
import { cx } from "classix";
import ArrowUpArrowDownVerticalIcon from "@epicgames/eds-react/icons/ArrowUpArrowDownVerticalIcon";
import ArrowUpIcon from "@epicgames/eds-react/icons/ArrowUpIcon";
import ArrowDownIcon from "@epicgames/eds-react/icons/ArrowDownIcon";
import {
  type Sortable,
  type BaseOrder,
  type DefaultOrder,
  useTableColumnState,
} from "./TableStateContext";
import { type TableCellProps, TableCell } from "./TableCell";
import * as styles from "./Table.css";

/**
 * @beta
 */
export type TableColumnProps = TableCellProps &
  Partial<Sortable> &
  Partial<DefaultOrder>;

/**
 * @beta
 */
export const TableColumn = React.forwardRef<
  HTMLTableCellElement,
  TableColumnProps
>(function TableColumn(
  {
    children,
    _index: index = 0,
    className,
    id,
    sortable,
    defaultOrder,
    onClick,
    onKeyUp,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const columnId = id || generatedId;
  const { order, sort } = useTableColumnState({
    id: columnId,
    index,
    sortable,
    defaultOrder,
  });
  const nextOrder: BaseOrder =
    order === "ascending" ? "descending" : "ascending";

  let Icon = ArrowUpArrowDownVerticalIcon;
  if (order === "ascending") Icon = ArrowUpIcon;
  if (order === "descending") Icon = ArrowDownIcon;

  return (
    <TableCell
      _index={index}
      _sortable={sortable}
      ref={ref}
      className={cx(className, styles.column)}
      id={columnId}
      aria-sort={order}
      onClick={event => {
        onClick?.(event);

        sort(nextOrder);
      }}
      onKeyUp={event => {
        onKeyUp?.(event);

        if (event.key === "Enter") sort(nextOrder);
      }}
      {...props}
    >
      {children}
      {order && <Icon className={styles.orderIcon} size={20} />}
    </TableCell>
  );
});
