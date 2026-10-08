"use client";

import React from "react";
import {
  TableHead as BaseTableHead,
  type TableHeadProps as BaseTableHeadProps,
} from "../base/Table";
import { TableSectionProvider } from "./TableSectionContext";

/**
 * @beta
 */
export type TableHeadProps = BaseTableHeadProps;

/**
 * @beta
 */
export const TableHead = React.forwardRef<
  HTMLTableSectionElement,
  TableHeadProps
>(function TableHead({ children, ...props }, ref) {
  return (
    <TableSectionProvider section="head">
      <BaseTableHead {...props} ref={ref}>
        {children}
      </BaseTableHead>
    </TableSectionProvider>
  );
});
