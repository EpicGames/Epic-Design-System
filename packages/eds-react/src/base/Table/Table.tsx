/* eslint-disable react/no-multi-comp */
import React from "react";
import { cx } from "classix";
import { textClasses } from "../../Text/Text.css";
import { type Props } from "../../internal/htmlProps";
import { uiMDTabular } from "../../Text/variant-styles/ui.css";
import * as styles from "./1-Table.css";

export type TableProps = React.ComponentPropsWithRef<"table">;
export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  function Table({ className, ...props }, ref) {
    return (
      <table
        {...props}
        className={cx(
          styles.table,
          textClasses({ variant: "uiMD" }),
          className
        )}
        ref={ref}
      />
    );
  }
);

export type TableColumnProps = React.ComponentPropsWithRef<"th">;
export const TableColumn = React.forwardRef<
  HTMLTableCellElement,
  TableColumnProps
>(function TableColumn({ className, ...props }, ref) {
  return <th {...props} className={cx(className, styles.th)} ref={ref} />;
});

export type TableHeadProps = React.ComponentPropsWithRef<"thead">;
export const TableHead = React.forwardRef<
  HTMLTableSectionElement,
  TableHeadProps
>(function TableHead(props, ref) {
  return <thead {...props} ref={ref} />;
});

export type TableBodyProps = React.ComponentPropsWithRef<"tbody">;
export const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  TableBodyProps
>(function TableBody({ className, ...props }, ref) {
  return (
    <tbody
      {...props}
      className={cx(className, styles.tbody({ size: "md" }))}
      ref={ref}
    />
  );
});

export type TableRowProps = React.ComponentPropsWithRef<"tr">;
export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  function TableRow({ className, ...props }, ref) {
    return <tr {...props} className={cx(className, styles.tr)} ref={ref} />;
  }
);

export type TableCellProps = Props<
  "td",
  {
    /**
     * Use for numeric data to apply tabular font style.
     */
    numeric?: boolean;
  }
>;
export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  function TableCell({ className, numeric, ...props }, ref) {
    return (
      <td
        {...props}
        className={cx(className, styles.td, numeric && uiMDTabular)}
        ref={ref}
      />
    );
  }
);
