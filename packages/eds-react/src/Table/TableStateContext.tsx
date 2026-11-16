"use client";

import React from "react";
import { type Noop, noop } from "../internal/noop";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("TableStateContext");
import { type CheckboxProps } from "../Checkbox";
import { useLocale } from "../EDSProvider";
import { useTable } from "./TableContext";
import { useTableSection } from "./TableSectionContext";

export type BaseId = string;
export type Id = {
  /**
   * The row id.
   */
  id: BaseId;
};

export type Collapsible = {
  /**
   * Whether the row is collapsible.
   */
  collapsible: boolean;
};

export type BaseSelectable = boolean;
export type Selectable = {
  /**
   * Whether the row is selectable.
   */
  selectable: BaseSelectable;
};

export type Sortable = {
  /**
   * Whether the column is sortable.
   */
  sortable: boolean;
};

export type BaseOrder = "ascending" | "descending" | "none";
export type DefaultOrder = {
  /**
   * The column default sort direction (uncontrolled)
   */
  defaultOrder: BaseOrder;
};
export type Order = {
  /**
   * The column sort direction
   */
  order: BaseOrder;
};

export type BaseIndex = number;
export type Index = {
  index: BaseIndex;
};
type ParentIndex = {
  parentIndex: BaseIndex;
};

type BaseExpanded = boolean;
export type DefaultExpanded = {
  /**
   * Whether the collapsible row is default expanded (uncontrolled).
   */
  defaultExpanded: BaseExpanded;
};
export type Expanded = {
  /**
   * Whether the collapsible row is expanded.
   */
  expanded: BaseExpanded;
};

export type BaseSelected = boolean;
export type DefaultSelected = {
  /**
   * Whether the collapsible row is default selected (uncontrolled).
   */
  defaultSelected: BaseSelected;
};
export type Selected = {
  /**
   * Whether the selectable row is selected.
   */
  selected: BaseSelected;
};

export type BaseSelectedAll = NonNullable<CheckboxProps["checked"]>;
type DefaultSelectedAll = {
  defaultSelectedAll: BaseSelectedAll;
};
type SelectedAll = {
  selectedAll: BaseSelectedAll;
};

type Hidden = {
  hidden: boolean;
};

export type BaseDefaultHidden = boolean;
export type DefaultHidden = {
  defaultHidden: BaseDefaultHidden;
};

export type BaseSubRows = number[];
export type SubRows = {
  subRows: BaseSubRows;
};

type Expand = {
  expand: Noop;
};

type Collapse = {
  collapse: Noop;
};

type Toggle = {
  toggle: Noop;
};

type BaseSelect = Noop;
type Select = {
  select: BaseSelect;
};

type Uncheck = {
  uncheck: Noop;
};

type UncheckAll = {
  uncheckAll: Noop;
};

type Check = {
  check: Noop;
};

type CheckAll = {
  checkAll: Noop;
};

type Swap = {
  swap: Noop;
};

type SwapAll = {
  swapAll: Noop;
};

type BaseSort = (order: BaseOrder) => void;
type Sort = {
  sort: BaseSort;
};

type RowState = Partial<Selected> & Partial<Expanded> & Hidden;

export type RowItem = Id &
  SubRows &
  Expand &
  Collapse &
  Toggle &
  Select &
  Uncheck &
  Check &
  Swap & {
    state: RowState;
    setState: React.Dispatch<React.SetStateAction<RowState>>;
  };

type ColumnState = Partial<Order>;

export type ColumnItem = Id &
  Sort & {
    state: ColumnState;
    setState: React.Dispatch<React.SetStateAction<ColumnState>>;
  };

type TableStateContextProps = {
  initRef: React.MutableRefObject<boolean>;
  rowsRef: React.MutableRefObject<Map<BaseIndex, RowItem>>;
  rowsIdMapRef: React.MutableRefObject<Map<BaseId, BaseIndex>>;
  columnsRef: React.MutableRefObject<Map<BaseIndex, ColumnItem>>;
  columnsIdMapRef: React.MutableRefObject<Map<BaseId, BaseIndex>>;
  prevented: boolean;
} & Selectable &
  SelectedAll & {
    setSelectedAll: React.Dispatch<React.SetStateAction<BaseSelectedAll>>;
  } & UncheckAll &
  CheckAll &
  SwapAll;

const defaultTableStateContextProps: TableStateContextProps = {
  initRef: { current: false },
  rowsRef: {
    get current() {
      return new Map();
    },
  },
  rowsIdMapRef: {
    get current() {
      return new Map();
    },
  },
  columnsRef: {
    get current() {
      return new Map();
    },
  },
  columnsIdMapRef: {
    get current() {
      return new Map();
    },
  },
  prevented: false,
  selectable: false,
  selectedAll: false,
  setSelectedAll: noop,
  uncheckAll: noop,
  checkAll: noop,
  swapAll: noop,
};

const TableStateContext = React.createContext<TableStateContextProps>(
  defaultTableStateContextProps
);

export type TableStateProviderProps =
  React.PropsWithChildren<DefaultSelectedAll>;

export const TableStateProvider: React.FC<TableStateProviderProps> = ({
  children,
  defaultSelectedAll,
}) => {
  const { isEmptyBody, loading, selection, onStateChange } = useTable();

  const initRef = React.useRef(defaultTableStateContextProps.initRef.current);
  const rowsRef = React.useRef(defaultTableStateContextProps.rowsRef.current);
  const rowsIdMapRef = React.useRef(
    defaultTableStateContextProps.rowsIdMapRef.current
  );
  const columnsRef = React.useRef(
    defaultTableStateContextProps.columnsRef.current
  );
  const columnsIdMapRef = React.useRef(
    defaultTableStateContextProps.columnsIdMapRef.current
  );

  React.useEffect(() => {
    initRef.current = true;
  }, [initRef]);

  const prevented = isEmptyBody || loading;

  React.useLayoutEffect(() => {
    onStateChange(prevState => {
      if (prevented) {
        return {
          ...prevState,
          rows: {},
          selectedId: null,
          selectedIds: [],
        };
      }

      return prevState;
    });
  }, [prevented, onStateChange]);

  const selectable = isEmptyBody && !loading ? false : Boolean(selection);

  const controlledSelectedAll = React.useMemo(
    () => defaultSelectedAll,
    [defaultSelectedAll]
  );
  const [selectedAll, setSelectedAll] = React.useState<BaseSelectedAll>(
    controlledSelectedAll
  );

  React.useLayoutEffect(() => {
    setSelectedAll(controlledSelectedAll);
  }, [controlledSelectedAll]);

  const { uncheckAll, checkAll, swapAll } = React.useMemo<
    CheckAll & UncheckAll & SwapAll
  >(() => {
    const trigger = (value?: boolean) => {
      if (prevented || selection !== "multiple") return;

      const selected = value === undefined ? selectedAll !== true : value;

      rowsRef.current.forEach(({ setState }) =>
        setState(state => {
          if (state.selected === undefined) return state;

          return state.selected === selected ? state : { ...state, selected };
        })
      );

      setSelectedAll(selected);
    };

    return {
      uncheckAll: () => trigger(false),
      checkAll: () => trigger(true),
      swapAll: () => trigger(),
    };
  }, [prevented, selection, rowsRef, selectedAll, setSelectedAll]);

  React.useLayoutEffect(() => {
    const getRow = (id: BaseId, callback: (item: RowItem) => void) => {
      const index = rowsIdMapRef.current.get(id);

      if (index === undefined) return;

      const row = rowsRef.current.get(index);

      if (row === undefined) {
        logger.error(
          `"${id}" does not exist. Pass the "id" property to the component.`
        );
      } else {
        callback(row);
      }
    };

    const getColumn = (id: BaseId, callback: (item: ColumnItem) => void) => {
      const index = columnsIdMapRef.current.get(id);

      if (index === undefined) return;

      const column = columnsRef.current.get(index);

      if (column === undefined) {
        logger.error(
          `"${id}" does not exist. Pass the "id" property to the component.`
        );
      } else {
        callback(column);
      }
    };

    onStateChange(prevState => ({
      ...prevState,
      expand: id => getRow(id, row => row.expand()),
      collapse: id => getRow(id, row => row.collapse()),
      toggle: id => getRow(id, row => row.toggle()),
      select: id => getRow(id, row => row.select()),
      uncheck: id => {
        if (id) {
          getRow(id, row => row.uncheck());
        } else {
          uncheckAll();
        }
      },
      check: id => {
        if (id) {
          getRow(id, row => row.check());
        } else {
          checkAll();
        }
      },
      swap: id => getRow(id, row => row.swap()),
      sort: (id, order) => getColumn(id, column => column.sort(order)),
    }));
  }, [
    onStateChange,
    rowsRef,
    rowsIdMapRef,
    columnsRef,
    columnsIdMapRef,
    uncheckAll,
    checkAll,
  ]);

  return (
    <TableStateContext.Provider
      value={{
        initRef,
        rowsRef,
        rowsIdMapRef,
        columnsRef,
        columnsIdMapRef,
        prevented,
        selectable,
        selectedAll,
        setSelectedAll,
        uncheckAll,
        checkAll,
        swapAll,
      }}
    >
      {children}
    </TableStateContext.Provider>
  );
};

export const useTableBaseState = () => React.useContext(TableStateContext);

type UseTableRowStateArgs = Id &
  ParentIndex &
  Index &
  SubRows &
  Partial<DefaultExpanded> &
  Partial<DefaultHidden> &
  Selectable &
  Partial<DefaultSelected> & {
    defaultParentSelected?: boolean;
  };

type UseTableRowStateReturnValue = RowState &
  Expand &
  Collapse &
  Toggle &
  Select &
  Uncheck &
  Check &
  Swap;

export const useTableRowState = ({
  id,
  index,
  parentIndex,
  subRows,
  defaultExpanded,
  defaultHidden,
  selectable: selectableRow,
  defaultSelected,
  defaultParentSelected,
}: UseTableRowStateArgs): UseTableRowStateReturnValue => {
  const { loading, selection, onStateChange } = useTable();
  const { section } = useTableSection();
  const {
    initRef,
    rowsRef,
    rowsIdMapRef,
    prevented,
    selectable: selectableTable,
    setSelectedAll,
  } = useTableBaseState();

  const collapsible = section === "body" && subRows.length > 0;
  const selectable =
    selectableTable &&
    selectableRow &&
    section === "body" &&
    parentIndex === index;

  const controlledSelectedState = React.useMemo<Partial<Selected>>(
    () => ({
      selected: selectable
        ? defaultSelected === true
        : defaultParentSelected === true
          ? true
          : undefined,
    }),
    [selectable, defaultSelected, defaultParentSelected]
  );
  const controlledExpandedState = React.useMemo<Partial<Expanded>>(
    () => ({
      expanded: collapsible ? defaultExpanded === true : undefined,
    }),
    [collapsible, defaultExpanded]
  );
  const controlledHiddenState = React.useMemo<Hidden>(
    () => ({
      hidden: defaultHidden === true,
    }),
    [defaultHidden]
  );

  const [state, setState] = React.useState<RowState>({
    ...controlledSelectedState,
    ...controlledExpandedState,
    ...controlledHiddenState,
  });

  React.useLayoutEffect(() => {
    setState(state => ({ ...state, ...controlledSelectedState }));
  }, [controlledSelectedState]);

  React.useLayoutEffect(() => {
    setState(state => ({ ...state, ...controlledExpandedState }));
  }, [controlledExpandedState]);

  React.useLayoutEffect(() => {
    setState(state => ({ ...state, ...controlledHiddenState }));
  }, [controlledHiddenState]);

  // Revalidate the newly added sub-row `hidden` state
  React.useLayoutEffect(() => {
    if (!initRef.current || collapsible) return;

    const row = rowsRef.current.get(parentIndex);

    if (row === undefined) return;

    const expanded = row.state.expanded;

    if (expanded === undefined) return;

    const hidden = !expanded;

    setState(state => {
      if (state.hidden === hidden) return state;

      return {
        ...state,
        hidden,
      };
    });
  }, [parentIndex, initRef, rowsRef, collapsible]);

  // Revalidate the newly added sub-row `selected` state
  React.useLayoutEffect(() => {
    if (selectable) return;
    const row = rowsRef.current.get(parentIndex);

    if (row === undefined) return;

    const selected = row.state.selected;

    if (selected === undefined) return;
    setState(state => {
      if (state.selected === selected) return state;
      return {
        ...state,
        selected,
      };
    });
  }, [parentIndex, rowsRef, selectable]);

  const { expand, collapse, toggle } = React.useMemo<
    Expand & Collapse & Toggle
  >(() => {
    // Recursively hide all descendants
    const hideAllDescendants = (childIndices: number[]) => {
      childIndices.forEach(childIndex => {
        const childRow = rowsRef.current.get(childIndex);
        if (childRow === undefined) return;
        childRow.setState(state =>
          state.hidden ? state : { ...state, hidden: true }
        );
        hideAllDescendants(childRow.subRows);
      });
    };

    // Show direct children; if a child was itself expanded, recursively show its children
    const showDirectChildren = (
      childIndices: number[],
      parentSelected: boolean | undefined
    ) => {
      childIndices.forEach(childIndex => {
        const childRow = rowsRef.current.get(childIndex);
        if (childRow === undefined) return;
        childRow.setState(state => ({
          ...state,
          selected: parentSelected,
          hidden: false,
        }));
        // If this child is expanded, also reveal its children recursively
        if (childRow.state.expanded) {
          showDirectChildren(childRow.subRows, parentSelected);
        }
      });
    };

    const trigger = (value?: boolean) => {
      if (loading || collapsible === false) return;

      const row = rowsRef.current.get(index);

      if (row === undefined) return;

      const expanded = value === undefined ? !row.state.expanded : value;

      if (row.state.expanded === expanded) return;
      row.setState(state => ({ ...state, expanded, hidden: false }));

      if (expanded) {
        // Expanding: show direct children, recursively show grandchildren if they were expanded
        const parentRow = rowsRef.current.get(parentIndex);
        showDirectChildren(subRows, parentRow?.state.selected);
      } else {
        // Collapsing: hide all descendants recursively
        hideAllDescendants(subRows);
      }
    };

    return {
      expand: () => trigger(true),
      collapse: () => trigger(false),
      toggle: () => trigger(),
    };
    // Compare serialized `subRows` to prevent recomputation
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, parentIndex, String(subRows), loading, rowsRef, collapsible]);

  // Recursively propagate selection to all descendants
  const propagateSelection = React.useCallback(
    (childIndices: number[], selected: boolean) => {
      childIndices.forEach(childIndex => {
        const childRow = rowsRef.current.get(childIndex);
        if (childRow === undefined) return;
        childRow.setState(state => ({ ...state, selected }));
        propagateSelection(childRow.subRows, selected);
      });
    },
    [rowsRef]
  );

  // Collect all descendant indices recursively
  const getAllDescendants = React.useCallback(
    (childIndices: number[]): number[] => {
      const result: number[] = [];
      childIndices.forEach(childIndex => {
        result.push(childIndex);
        const childRow = rowsRef.current.get(childIndex);
        if (childRow) result.push(...getAllDescendants(childRow.subRows));
      });
      return result;
    },
    [rowsRef]
  );

  // single select handler
  const select = React.useCallback<BaseSelect>(() => {
    if (prevented || selection !== "single" || selectable === false) return;

    // The clicked row and its descendants are governed by propagation below;
    // exclude them from the deselect sweep so re-clicking an already-selected
    // parent does not clear its own children.
    const clickedSubtree = new Set([index, ...getAllDescendants(subRows)]);

    rowsRef.current.forEach(({ setState }, key) =>
      setState(state => {
        if (state.selected === undefined) return state;

        if (key === index) {
          return state.selected === false
            ? { ...state, selected: true }
            : state;
        }

        if (clickedSubtree.has(key)) return state;

        return state.selected === true ? { ...state, selected: false } : state;
      })
    );
    // Propagate the clicked row's resulting selected state to all descendants.
    // In single-select the clicked row always ends up selected, so descendants
    // mirror that (true) rather than the inverse of the prior state.
    propagateSelection(subRows, true);
  }, [
    index,
    prevented,
    selection,
    rowsRef,
    selectable,
    subRows,
    propagateSelection,
    getAllDescendants,
  ]);

  const { uncheck, check, swap } = React.useMemo<Uncheck & Check & Swap>(() => {
    const trigger = (value?: boolean) => {
      if (prevented || selection !== "multiple" || selectable === false) return;

      const row = rowsRef.current.get(index);

      if (row === undefined) return;

      const selected = value === undefined ? !row.state.selected : value;

      row.setState(state => ({ ...state, selected }));

      // Propagate to all descendants recursively
      propagateSelection(subRows, selected);

      const allDescendants = getAllDescendants(subRows);

      let selectableRows = 0;
      let selectedRows = 0;

      rowsRef.current.forEach(({ state }, key) => {
        if (state.selected !== undefined) {
          selectableRows += 1;
          // Use the new `selected` value for the current row and its descendants
          let isSelected: boolean;
          if (key === index || allDescendants.includes(key)) {
            isSelected = selected;
          } else {
            isSelected = state.selected;
          }
          if (isSelected) selectedRows += 1;
        }
      });

      setSelectedAll(() => {
        if (selectedRows === 0) return false;

        return selectableRows === selectedRows ? true : "indeterminate";
      });
    };

    return {
      uncheck: () => trigger(false),
      check: () => trigger(true),
      swap: () => trigger(),
    };
  }, [
    index,
    prevented,
    selection,
    setSelectedAll,
    rowsRef,
    selectable,
    subRows,
    propagateSelection,
    getAllDescendants,
  ]);

  React.useLayoutEffect(() => {
    if (prevented || section === "head") return;

    const rows = rowsRef.current;
    const rowsIdMap = rowsIdMapRef.current;

    rows.set(index, {
      id,
      subRows,
      state,
      expand,
      collapse,
      toggle,
      select,
      uncheck,
      check,
      swap,
      setState,
    });
    rowsIdMap.set(id, index);

    return () => {
      rows.delete(index);
      rowsIdMap.delete(id);
    };
  }, [
    id,
    index,
    subRows,
    prevented,
    section,
    rowsRef,
    rowsIdMapRef,
    state,
    expand,
    collapse,
    toggle,
    select,
    uncheck,
    check,
    swap,
  ]);

  React.useLayoutEffect(() => {
    if (prevented || section === "head") return;

    onStateChange(prevState => ({
      ...prevState,
      rows: {
        ...prevState.rows,
        [id]: {
          id,
          collapsible,
          expanded: state.expanded,
          selectable,
          selected: state.selected,
        },
      },
    }));

    return () => {
      onStateChange(prevState => {
        delete prevState.rows[id];

        return { ...prevState, rows: prevState.rows };
      });
    };
  }, [
    id,
    prevented,
    section,
    collapsible,
    selectable,
    state.expanded,
    state.selected,
    onStateChange,
  ]);
  React.useLayoutEffect(() => {
    if (prevented || section === "head") return;

    onStateChange(prevState => {
      if (selection === "single") {
        return state.selected ? { ...prevState, selectedId: id } : prevState;
      }

      if (selection === "multiple") {
        return {
          ...prevState,
          selectedIds: state.selected
            ? prevState.selectedIds.concat(id)
            : prevState.selectedIds.filter(selectedId => id !== selectedId),
        };
      }

      return prevState;
    });

    return () => {
      onStateChange(prevState => {
        if (selection === "single") {
          return id === prevState.selectedId
            ? { ...prevState, selectedId: null }
            : prevState;
        }

        if (selection === "multiple") {
          return {
            ...prevState,
            selectedIds: prevState.selectedIds.filter(
              selectedId => id !== selectedId
            ),
          };
        }

        return prevState;
      });
    };
  }, [id, prevented, section, selection, state.selected, onStateChange]);

  return {
    ...state,
    expand,
    collapse,
    toggle,
    select,
    uncheck,
    check,
    swap,
  };
};

type UseTableColumnStateArgs = Id &
  Index &
  Partial<Sortable> &
  Partial<DefaultOrder>;

type UseTableColumnStateReturnValue = Partial<Order> & Sort;

export const useTableColumnState = ({
  id,
  index,
  sortable = false,
  defaultOrder,
}: UseTableColumnStateArgs): UseTableColumnStateReturnValue => {
  const locale = useLocale();
  const { onStateChange } = useTable();
  const { columnsRef, columnsIdMapRef, prevented } = useTableBaseState();

  const controlledOrderState = React.useMemo<Partial<Order>>(
    () => ({
      order: sortable ? defaultOrder || "none" : undefined,
    }),
    [sortable, defaultOrder]
  );
  const [state, setState] = React.useState<ColumnState>({
    ...controlledOrderState,
  });

  React.useLayoutEffect(() => {
    setState(state => ({ ...state, ...controlledOrderState }));
  }, [controlledOrderState]);

  const sort = React.useCallback<BaseSort>(
    order => {
      if (prevented || !sortable) return;

      columnsRef.current.forEach(({ setState }, key) =>
        setState(state => {
          if (state.order === undefined) return state;

          if (key === index) return { ...state, order };

          return state.order !== "none" ? { ...state, order: "none" } : state;
        })
      );

      onStateChange(prevState => ({
        ...prevState,
        sorted: {
          id,
          order,
          to: (a, b) => {
            if (order === "none") return 0;

            const first = JSON.stringify(a[id]);
            const second = JSON.stringify(b[id]);
            const comparison = first.localeCompare(second, locale);

            return order === "descending" ? -comparison : comparison;
          },
        },
      }));
    },
    [id, index, sortable, locale, onStateChange, columnsRef, prevented]
  );

  React.useLayoutEffect(() => {
    const columns = columnsRef.current;
    const columnsIdMap = columnsIdMapRef.current;

    columns.set(index, {
      id,
      sort,
      state,
      setState,
    });
    columnsIdMap.set(id, index);

    return () => {
      columns.delete(index);
      columnsIdMap.delete(id);
    };
  }, [id, index, columnsRef, columnsIdMapRef, state, sort]);

  React.useLayoutEffect(() => {
    onStateChange(prevState => ({
      ...prevState,
      columns: {
        ...prevState.columns,
        [id]: {
          id,
          sortable,
          order: state.order,
        },
      },
    }));

    return () => {
      onStateChange(prevState => {
        delete prevState.columns[id];

        return { ...prevState, columns: prevState.columns };
      });
    };
  }, [id, sortable, onStateChange, state.order]);

  return { ...state, sort };
};
