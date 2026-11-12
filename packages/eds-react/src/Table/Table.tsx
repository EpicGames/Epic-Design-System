"use client";

import React from "react";
import { cx } from "classix";
import { mergeRefs } from "../internal/mergeRefs";
import { getValidChildren } from "../internal/getValidChildren";
import { FocusScopeProvider } from "../internal/FocusScope";
import { useIsOverflown } from "../internal/useIsOverflown";
import { useLocalization } from "../internal/useLocalization";
import {
  Table as BaseTable,
  type TableProps as BaseTableProps,
} from "../base/Table";
import {
  type OptionalSelection,
  type SingleSelection,
  type MultipleSelection,
  type OnStateChange,
  TableProvider,
} from "./TableContext";
import { type BaseSelectedAll, TableStateProvider } from "./TableStateContext";
import { type TableBodyProps } from "./TableBody";
import { type TableRowProps } from "./TableRow";
import { HEAD_ROW_INDEX } from "./tableRowTags";
import { type TableColumnProps } from "./TableColumn";
import * as styles from "./Table.css";

// TODO(v4): Rethink the prop `scrollable` name and make it default behaviour
type TableOwnProps = {
  /**
   * Renders the `<table>` inside a horizontal scroll region so an overflowing
   * table scrolls within the component instead of the page.
   *
   * Left off, the `<table>` renders on its own and the surrounding layout owns
   * any overflow.
   *
   * @default false
   */
  scrollable?: boolean;
  /**
   * Accessible name for the horizontal scroll region. When provided, the region
   * is exposed as a named `region` landmark; when omitted, no landmark is added
   * and the region is only focusable while it overflows.
   *
   * Only applies while `scrollable` is enabled.
   *
   * Can also be set globally via `EDSProvider`'s `localization`.
   */
  scrollRegionLabel?: string;
};

/**
 * @beta
 */
export type TableProps = BaseTableProps &
  TableOwnProps &
  (OptionalSelection | SingleSelection | MultipleSelection) &
  Partial<OnStateChange>;

/**
 * @beta
 */
export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  function Table(
    {
      children,
      className,
      selection,
      selectionColumnLabel,
      selectionAllInputLabel,
      selectionInputLabel,
      onStateChange,
      scrollable = false,
      scrollRegionLabel,
      ...props
    },
    forwardedRef
  ) {
    const tableRef = React.useRef<HTMLTableElement>(null);
    const scrollRegionRef = React.useRef<HTMLDivElement>(null);

    // The `<table>` is observed too: a ResizeObserver on the region alone never
    // fires when the table's content grows inside an unchanged border box.
    const isOverflown = useIsOverflown(scrollRegionRef, {
      axis: "inline",
      observe: [tableRef],
    });

    const { scrollRegionLabel: resolvedScrollRegionLabel } = useLocalization(
      "Table",
      { scrollRegionLabel }
    );

    const [head, body] = getValidChildren<TableBodyProps>(children, true);
    const [headRow] = getValidChildren<TableRowProps>(
      head?.props.children,
      true
    );
    const headColumns = getValidChildren<TableColumnProps>(
      headRow?.props.children,
      true
    );
    const bodyRows = getValidChildren<TableRowProps>(
      body?.props.children,
      true
    );

    const isEmptyBody = bodyRows.length === 0;
    const loading = body?.props?.loading || false;

    let defaultSelectedAll: BaseSelectedAll | undefined = undefined;

    let collapsible = false;

    const sortable = headColumns.some(child => child.props.sortable);

    // Build a tree from the flat row list to support nested subrows.
    //
    // Rows declare their nesting depth via the `subRow` prop:
    //   - undefined / false → root row (depth 0)
    //   - true / 1          → direct child (depth 1)
    //   - 2, 3, …           → grandchild, great-grandchild, etc.
    //
    // The tree is used to derive:
    //   - parent–child relationships (for expand/collapse visibility)
    //   - aria-level, aria-posinset, aria-setsize (for treegrid a11y)
    //   - maxDepth (for stable spacer column sizing)

    type TreeNode = {
      index: number;
      depth: number;
      parentIndex: number;
      subRows: number[];
    };

    const nodeMap = new Map<number, TreeNode>();

    // ancestorStack[d] holds the index of the most recent row at depth d.
    // Used to look up the parent of any new row: the parent of a row at
    // depth d is the most recent row at depth d-1.
    const ancestorStack: number[] = [];

    bodyRows.forEach((child, index) => {
      const subRow = child.props.subRow;
      let depth =
        subRow === undefined || subRow === false
          ? 0
          : subRow === true
            ? 1
            : subRow;

      // Clamp depth so rows can't skip levels (e.g. subRow={3} right after
      // a root row would be clamped to depth 1).
      const maxValidDepth = ancestorStack.length;
      if (depth > maxValidDepth) depth = maxValidDepth;

      // Trim the stack: any ancestors deeper than the current depth are no
      // longer valid parents for future rows.
      ancestorStack.length = depth;

      // Root rows are their own parent (parentIndex === index).
      const parentIndex = depth === 0 ? index : ancestorStack[depth - 1];

      const node: TreeNode = { index, depth, parentIndex, subRows: [] };
      nodeMap.set(index, node);

      if (depth > 0) {
        const parentNode = nodeMap.get(parentIndex);
        if (parentNode) parentNode.subRows.push(index);
      }

      ancestorStack[depth] = index;
    });

    // maxDepth drives the spacer column minWidth so it stays stable
    // regardless of which rows are currently expanded/visible.
    let maxDepth = 0;
    for (const [, node] of nodeMap) {
      if (node.depth > maxDepth) maxDepth = node.depth;
    }

    // Group siblings by parent for aria-posinset / aria-setsize.
    // Root rows (depth 0) share a virtual parent key of -1.
    const siblingGroups = new Map<number, number[]>();
    for (const [, node] of nodeMap) {
      const key = node.depth === 0 ? -1 : node.parentIndex;
      let group = siblingGroups.get(key);
      if (!group) {
        group = [];
        siblingGroups.set(key, group);
      }
      group.push(node.index);
    }

    // A row is hidden by default when any ancestor in its chain is collapsed
    // (i.e. doesn't have defaultExpanded={true}).
    const isDefaultHidden = (node: TreeNode): boolean => {
      if (node.depth === 0) return false;
      const parentNode = nodeMap.get(node.parentIndex);
      if (!parentNode) return false;
      const parentExpanded = bodyRows[parentNode.index].props.defaultExpanded;
      if (parentExpanded !== true) return true;
      return isDefaultHidden(parentNode);
    };

    // Inject internal props into each row element.
    // _level, _posinset, _setsize map to aria-level, aria-posinset,
    // aria-setsize on the rendered <tr> for treegrid accessibility.
    for (const [nodeIndex, node] of nodeMap) {
      const level = node.depth + 1; // aria-level is 1-based
      const siblings =
        siblingGroups.get(node.depth === 0 ? -1 : node.parentIndex) || [];
      const posinset = siblings.indexOf(nodeIndex) + 1;
      const setsize = siblings.length;

      if (node.depth === 0) {
        let {
          defaultExpanded,
          // eslint-disable-next-line prefer-const
          selectable = true,
          defaultSelected,
        } = bodyRows[nodeIndex].props;

        // Rows without children can't be expanded.
        if (node.subRows.length === 0) defaultExpanded = undefined;

        if (selection && selectable) {
          if (defaultSelectedAll === undefined) {
            defaultSelectedAll = defaultSelected === true;
          } else if (defaultSelectedAll === false) {
            defaultSelectedAll = defaultSelected ? "indeterminate" : false;
          } else if (defaultSelectedAll === true) {
            defaultSelectedAll = defaultSelected ? true : "indeterminate";
            if (selection === "single") defaultSelected = undefined;
          }
        }

        bodyRows[nodeIndex] = React.cloneElement(bodyRows[nodeIndex], {
          _parentIndex: nodeIndex,
          _index: nodeIndex,
          _level: level,
          _posinset: posinset,
          _setsize: setsize,
          _subRows: node.subRows,
          defaultExpanded,
          defaultSelected,
        });

        // Mark the table as collapsible if any row has children.
        if (collapsible === false && node.subRows.length > 0) {
          collapsible = true;
        }
      } else {
        let defaultExpanded = bodyRows[nodeIndex].props.defaultExpanded;

        // Rows without children can't be expanded.
        if (node.subRows.length === 0) defaultExpanded = undefined;

        if (collapsible === false && node.subRows.length > 0) {
          collapsible = true;
        }

        // Walk up to the root ancestor to propagate its defaultSelected.
        let rootAncestor = node;
        while (rootAncestor.depth > 0) {
          const parent = nodeMap.get(rootAncestor.parentIndex);
          if (!parent) break;
          rootAncestor = parent;
        }
        const rootDefaultSelected =
          bodyRows[rootAncestor.index].props.defaultSelected;

        bodyRows[nodeIndex] = React.cloneElement(bodyRows[nodeIndex], {
          _parentIndex: node.parentIndex,
          _index: nodeIndex,
          _level: level,
          _posinset: posinset,
          _setsize: setsize,
          _subRows: node.subRows,
          _defaultHidden: isDefaultHidden(node),
          _defaultParentSelected:
            rootDefaultSelected === true ? true : undefined,
          defaultExpanded,
          defaultSelected: undefined, // Only root rows participate in selection
        });
      }
    }

    const headRows = headRow
      ? [
          React.cloneElement(headRow, {
            _parentIndex: HEAD_ROW_INDEX,
            _index: HEAD_ROW_INDEX,
            subRow: undefined,
            defaultExpanded: undefined,
            defaultSelected: undefined,
          }),
        ]
      : null;

    const validChildren = [
      head ? React.cloneElement(head, { children: headRows }) : null,
      body ? React.cloneElement(body, { children: bodyRows }) : null,
    ];

    const table = (
      <BaseTable
        {...props}
        ref={mergeRefs(forwardedRef, tableRef)}
        className={cx(className, styles.table)}
        role="treegrid"
        aria-multiselectable={selection === "multiple"}
      >
        {validChildren}
      </BaseTable>
    );

    return (
      <FocusScopeProvider scopeRef={tableRef}>
        <TableProvider
          loading={loading}
          isEmptyBody={isEmptyBody}
          columns={headColumns.length || 1}
          collapsible={collapsible}
          maxDepth={maxDepth}
          selection={selection}
          selectionColumnLabel={selectionColumnLabel}
          selectionAllInputLabel={selectionAllInputLabel}
          selectionInputLabel={selectionInputLabel}
          sortable={sortable}
          onStateChange={onStateChange}
        >
          <TableStateProvider defaultSelectedAll={defaultSelectedAll || false}>
            {scrollable ? (
              <div
                ref={scrollRegionRef}
                className={styles.scrollRegion}
                // An unnamed `region` is an anonymous landmark, so the role is
                // only exposed once the consumer names it.
                role={resolvedScrollRegionLabel ? "region" : undefined}
                aria-label={resolvedScrollRegionLabel}
                tabIndex={isOverflown ? 0 : undefined}
              >
                {table}
              </div>
            ) : (
              table
            )}
          </TableStateProvider>
        </TableProvider>
      </FocusScopeProvider>
    );
  }
);
