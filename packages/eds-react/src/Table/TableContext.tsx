"use client";

import React from "react";
import { noop } from "../internal/noop";
import { type Sortable } from "./TableStateContext";
import { type Loading } from "./TableBody";
import { type BaseOnChange } from "./useTableState";

type BaseActiveRow = number;

type IsEmptyBody = {
  isEmptyBody: boolean;
};

type Collapsible = {
  collapsible: boolean;
};

type MaxDepth = {
  maxDepth: number;
};

type Columns = {
  columns: number;
};

type BaseSelection = "single" | "multiple";
type Selection<T extends BaseSelection | undefined = BaseSelection> = {
  /**
   * Whether the `TableRow` is selectable.
   */
  selection: T;
};

type SelectionColumnLabel = {
  /**
   * The a11y label for the selectable `TableColumn`.
   */
  selectionColumnLabel: string;
};

type SelectionAllInputLabel = {
  /**
   * The a11y label for `Checkbox` in the selectable `TableColumn`.
   */
  selectionAllInputLabel: string;
};

type SelectionInputLabel = {
  /**
   * The a11y label for the `Radio` or `Checkbox` in the selectable `TableCell`.
   */
  selectionInputLabel: string;
};

export type OptionalSelection = Partial<
  Selection<undefined> &
    SelectionColumnLabel &
    SelectionAllInputLabel &
    SelectionInputLabel
>;

export type SingleSelection = Selection<"single"> &
  SelectionColumnLabel &
  Partial<SelectionAllInputLabel> &
  SelectionInputLabel;

export type MultipleSelection = Selection<"multiple"> &
  SelectionColumnLabel &
  SelectionAllInputLabel &
  SelectionInputLabel;

type MixedSelection = Partial<
  Selection &
    SelectionColumnLabel &
    SelectionAllInputLabel &
    SelectionInputLabel
>;

export type OnStateChange = {
  /**
   * The table state change callback. To manage the state, use the `onChange` callback from the `useTableState` hook.
   */
  onStateChange: BaseOnChange;
};

type TableContextProps = Loading &
  IsEmptyBody &
  Columns &
  Collapsible &
  MaxDepth &
  MixedSelection &
  Sortable &
  OnStateChange & {
    activeRow: BaseActiveRow;
    setActiveRow: React.Dispatch<React.SetStateAction<BaseActiveRow>>;
  };

export const defaultTableContextProps: TableContextProps = {
  loading: false,
  isEmptyBody: false,
  columns: 0,
  collapsible: false,
  maxDepth: 0,
  sortable: false,
  activeRow: 0,
  setActiveRow: noop,
  onStateChange: noop,
};

const TableContext = React.createContext<TableContextProps>(
  defaultTableContextProps
);

export type TableProviderProps = React.PropsWithChildren<
  Loading &
    IsEmptyBody &
    Columns &
    Collapsible &
    MaxDepth &
    MixedSelection &
    Sortable &
    Partial<OnStateChange>
>;

export const TableProvider: React.FC<TableProviderProps> = ({
  children,
  loading,
  isEmptyBody,
  columns,
  collapsible,
  maxDepth,
  selection,
  selectionColumnLabel,
  selectionAllInputLabel,
  selectionInputLabel,
  sortable,
  onStateChange = defaultTableContextProps.onStateChange,
}) => {
  const [activeRow, setActiveRow] = React.useState<BaseActiveRow>(
    defaultTableContextProps.activeRow
  );

  return (
    <TableContext.Provider
      value={{
        loading,
        isEmptyBody,
        columns,
        activeRow,
        setActiveRow,
        collapsible,
        maxDepth,
        selection,
        selectionColumnLabel,
        selectionAllInputLabel,
        selectionInputLabel,
        sortable,
        onStateChange,
      }}
    >
      {children}
    </TableContext.Provider>
  );
};

export const useTable = () => React.useContext(TableContext);
