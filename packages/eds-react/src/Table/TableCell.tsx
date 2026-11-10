"use client";

import React from "react";
import { cx } from "classix";
import { themeVars } from "@epicgames/eds-react/theme";
import { mergeRefs } from "../internal/mergeRefs";
import { useFocusScope } from "../internal/FocusScope";
import { Skeleton } from "../Skeleton";
import {
  TableCell as BaseTableCell,
  TableColumn as BaseTableColumn,
  type TableCellProps as BaseTableCellProps,
} from "../base/Table";
import { type BaseIndex } from "./TableStateContext";
import { useTable } from "./TableContext";
import { useTableSection } from "./TableSectionContext";
import { useTableRow } from "./TableRowContext";
import { rowCellTag, columnCellTag } from "./tableCellTags";
import * as styles from "./Table.css";

/**
 * @beta
 */
export type TableCellProps = BaseTableCellProps & {
  /**
   * Whether to match cell width with min. content width.
   */
  noStretch?: boolean;
  /**
   * Use for numeric data to apply tabular font style.
   */
  numeric?: boolean;
  /** @internal */
  _virtual?: boolean;
  /** @internal */
  _selectable?: boolean;
  /** @internal */
  _collapsible?: boolean;
  /** @internal */
  _sortable?: boolean;
  /** @internal */
  _index?: BaseIndex;
};

/**
 * @beta
 */
export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  function TableCell(
    {
      children,
      _virtual,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      _selectable: selectable = false,
      _collapsible: collapsible = false,
      _sortable: sortable = false,
      _index: index = 0,
      className,
      noStretch = false,
      onKeyDownCapture,
      ...props
    },
    ref
  ) {
    const cellRef = React.useRef<HTMLTableCellElement>(null);

    const { selection, sortable: tableSortable } = useTable();
    const { section, loading, loadingLabel } = useTableSection();
    const {
      index: rowIndex,
      suppressed,
      skip: rowSkip,
      focusScopeRef,
    } = useTableRow();

    const {
      names: [rowCell, columnCell],
      focused,
      focusFirst,
      focusLast,
      focusPrevious,
      focusNext,
    } = useFocusScope(
      cellRef,
      React.useMemo(() => {
        const skipHead =
          section === "head" && selection !== "multiple" && !tableSortable;

        return {
          skip: skipHead || collapsible || rowSkip,
          ignore: true,
          click: sortable,
          suppressed,
          groups: [
            { name: rowCellTag(rowIndex) },
            { name: columnCellTag(index) },
          ],
        };
      }, [
        collapsible,
        sortable,
        index,
        selection,
        tableSortable,
        section,
        rowIndex,
        suppressed,
        rowSkip,
      ])
    );

    React.useEffect(() => {
      focusScopeRef.current.cell.focusFirst = () =>
        focusFirst({ name: rowCell, tabbable: true });
      focusScopeRef.current.cell.focusLast = () =>
        focusLast({ name: rowCell, tabbable: true });
    }, [focusScopeRef, rowCell, focusFirst, focusLast]);

    const Component = section === "body" ? BaseTableCell : BaseTableColumn;

    return (
      <Component
        {...props}
        ref={mergeRefs(ref, cellRef)}
        className={cx(
          className,
          styles.cell,
          noStretch && styles.noStretchCell
        )}
        role={section === "body" ? "gridcell" : undefined}
        tabIndex={collapsible ? undefined : focused ? 0 : -1}
        onKeyDownCapture={event => {
          onKeyDownCapture?.(event);

          if (
            [
              "ArrowLeft",
              "ArrowRight",
              "ArrowUp",
              "ArrowDown",
              "Home",
              "End",
            ].includes(event.key)
          ) {
            if (event.currentTarget.contains(event.target as Node) === false)
              return;

            // Skip table navigation when an interactive element (e.g. Select, Combobox)
            // has its popup expanded — let the element handle its own keyboard navigation.
            const target = event.target as HTMLElement;
            if (
              target.getAttribute?.("aria-expanded") === "true" &&
              target.hasAttribute?.("aria-haspopup")
            )
              return;

            // Prevent default event for some native elements inside `TableCell` that have the arrow controls.
            event.preventDefault();
            // Stop event propagation to `TableRow` since it has the same controls.
            event.stopPropagation();

            if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
              const focus =
                event.key === "ArrowLeft" ? focusPrevious : focusNext;

              focus({
                name: rowCell,
                tabbable: true,
                onOutOfBounds:
                  event.key === "ArrowRight" || section === "head"
                    ? undefined
                    : focusScopeRef.current.row.focus,
              });
            }

            if (["ArrowUp", "ArrowDown"].includes(event.key)) {
              const focus = event.key === "ArrowUp" ? focusPrevious : focusNext;

              focus({
                name: columnCell,
                tabbable: "first",
              });
            }

            if (["Home", "End"].includes(event.key)) {
              const focus = event.key === "Home" ? focusFirst : focusLast;

              focus({
                name: event.ctrlKey ? columnCell : rowCell,
                tabbable: true,
              });
            }
          }
        }}
      >
        {loading ? (
          <Skeleton
            sizeVar={themeVars.table.area.skeleton}
            aria-label={loadingLabel}
            className={styles.skeleton}
          />
        ) : (
          children
        )}
      </Component>
    );
  }
);
