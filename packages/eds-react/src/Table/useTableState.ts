"use client";

import React from "react";
import type { Prettify } from "../internal/types";
import { noop } from "../internal/noop";
import {
  type BaseId,
  type Id,
  type Collapsible,
  type Expanded,
  type Selectable,
  type Selected,
  type Sortable,
  type BaseOrder,
  type Order,
} from "./TableStateContext";

type BaseRows = Record<
  BaseId,
  Id & Collapsible & Partial<Expanded> & Selectable & Partial<Selected>
>;

type BaseColumns = Record<BaseId, Id & Sortable & Partial<Order>>;

export type BaseOnChange = React.Dispatch<React.SetStateAction<TableState>>;
type OnChange = {
  /**
   * The row state change callback. It should be passed to the `onStateChange` property of the `Table` component.
   */
  onChange: BaseOnChange;
};

type BaseSorted = Order & {
  /**
   * The column id.
   */
  id: BaseId;
  /**
   * The default sort comparator based on `localeCompare`.
   */
  to: (a: Record<BaseId, unknown>, b: Record<BaseId, unknown>) => number;
};

export type TableState = Prettify<
  {
    /**
     * The state of the rows. The object key is the `id` property passed to the `TableRow` component.
     */
    rows: Prettify<Partial<BaseRows>, true>;
    /**
     * The state of the columns. The object key is the `id` property passed to the `TableColumn` component.
     */
    columns: Prettify<Partial<BaseColumns>, true>;
    /**
     * The selected row id when selection is single. The `id` value is the `id` property passed to the `TableRow` component.
     */
    selectedId: null | BaseId;
    /**
     * The selected rows ids when selection is multiple. The `id` value is the `id` property passed to the `TableRow` component.
     */
    selectedIds: BaseId[];
    /**
     * The active column sort state.
     */
    sorted: null | Prettify<BaseSorted>;
    /**
     * If the row is collapsible, expand it by `id`. The `id` argument is the `id` property passed to the `TableRow` component.
     */
    expand: (id: BaseId) => void;
    /**
     * If the row is collapsible, collapse it by `id`. The `id` argument is the `id` property passed to the `TableRow` component.
     */
    collapse: (id: BaseId) => void;
    /**
     * If the row is collapsible, expand or collapse it by `id` based on its current state. The `id` argument is the `id` property passed to the `TableRow` component.
     */
    toggle: (id: BaseId) => void;
    /**
     * If the row is single selectable, select it by `id`. The `id` argument is the `id` property passed to the `TableRow` component.
     */
    select: (id: BaseId) => void;
    /**
     * If the row is multiple selectable, uncheck it by `id`. The `id` argument is the `id` property passed to the `TableRow` component.
     */
    uncheck: (id?: BaseId) => void;
    /**
     * If the row is multiple selectable, check it by `id`. The `id` argument is the `id` property passed to the `TableRow` component.
     */
    check: (id?: BaseId) => void;
    /**
     * If the row is multiple selectable, uncheck or check it by `id` based on its current state. The `id` argument is the `id` property passed to the `TableRow` component.
     */
    swap: (id: BaseId) => void;
    /**
     * If the column is sortable, sort it by `id`. The `id` argument is the `id` property passed to the `TableColumn` component.
     */
    sort: (id: BaseId, order: BaseOrder) => void;
  },
  true
>;

type UseTableStateReturnValue = TableState & OnChange;

export const useTableState = (): UseTableStateReturnValue => {
  const [state, onChange] = React.useState<TableState>({
    rows: {},
    columns: {},
    selectedId: null,
    selectedIds: [],
    sorted: null,
    expand: noop,
    collapse: noop,
    toggle: noop,
    select: noop,
    uncheck: noop,
    check: noop,
    swap: noop,
    sort: noop,
  });

  return { ...state, onChange };
};
