"use client";

import React from "react";
import { type Noop, noop } from "../internal/noop";

export type TableRowContextFocusScope = {
  row: { focus: Noop };
  cell: {
    focusFirst: Noop;
    focusLast: Noop;
  };
};

export type TableRowContextProps = {
  index: number;
  suppressed: boolean;
  skip: boolean;
  focusScopeRef: React.MutableRefObject<TableRowContextFocusScope>;
};

export const defaultTableRowContextProps: TableRowContextProps = {
  index: 0,
  suppressed: true,
  skip: false,
  focusScopeRef: {
    get current() {
      return {
        row: { focus: noop },
        cell: {
          focusFirst: noop,
          focusLast: noop,
        },
      };
    },
  },
};

export const TableRowContext = React.createContext<TableRowContextProps>(
  defaultTableRowContextProps
);

export type TableRowProviderProps =
  React.PropsWithChildren<TableRowContextProps>;

export const TableRowProvider: React.FC<TableRowProviderProps> = ({
  children,
  index,
  suppressed,
  skip,
  focusScopeRef,
}) => (
  <TableRowContext.Provider value={{ index, suppressed, skip, focusScopeRef }}>
    {children}
  </TableRowContext.Provider>
);

export const useTableRow = () => React.useContext(TableRowContext);
