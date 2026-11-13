/* eslint-disable react/no-multi-comp */
"use client";

import React, { useId } from "react";
import { cx } from "classix";
import ChevronDownIcon from "@epicgames/eds-react/icons/ChevronDownIcon";
import ChevronUpIcon from "@epicgames/eds-react/icons/ChevronUpIcon";
import { mergeRefs } from "../internal/mergeRefs";
import { getValidChildren } from "../internal/getValidChildren";
import {
  type FocusScopeOutOfBoundsCallback,
  useFocusScope,
} from "../internal/FocusScope";
import { VisuallyHidden } from "../base/VisuallyHidden";
import {
  TableRow as BaseTableRow,
  type TableRowProps as BaseTableRowProps,
} from "../base/Table";
import { type RadioProps as BaseRadioProps } from "../Radio";
import { Checkbox } from "../Checkbox";
import * as baseRadioStyles from "../Radio/Radio.css";
import { IconButton } from "../IconButton";
import { Stack } from "../Stack";
import { themeVars } from "../theme/themeVars.css";
import { defaultTableContextProps, useTable } from "./TableContext";
import { useTableSection } from "./TableSectionContext";
import {
  type BaseIndex,
  type BaseSubRows,
  type BaseSelectable,
  type BaseSelected,
  type BaseDefaultHidden,
  type DefaultExpanded,
  type DefaultSelected,
  useTableBaseState,
  useTableRowState,
} from "./TableStateContext";
import {
  type TableRowContextFocusScope,
  defaultTableRowContextProps,
  TableRowProvider,
} from "./TableRowContext";
import { type TableCellProps, TableCell } from "./TableCell";
import { rowCellTag } from "./tableCellTags";
import { HEAD_ROW_INDEX, sectionRowTag } from "./tableRowTags";
import * as styles from "./Table.css";

/**
 * @beta
 */
export type TableRowProps = BaseTableRowProps &
  Partial<DefaultExpanded> &
  Partial<DefaultSelected> & {
    /**
     * Whether the row is a collapsible sub row.
     * Pass `true` or `1` for a direct child, `2` for a grandchild, etc.
     * @default false
     */
    subRow?: boolean | number;
    /**
     * Whether the row is selectable. The property takes effect only if `Table` has the `selection` property.
     * @default true
     */
    selectable?: BaseSelectable;
    /** @internal */
    _virtual?: boolean;
    /** @internal */
    _parentIndex?: BaseIndex;
    /** @internal */
    _index?: BaseIndex;
    /** @internal */
    _subRows?: BaseSubRows;
    /** @internal */
    _posinset?: BaseIndex;
    /** @internal */
    _setsize?: BaseIndex;
    /** @internal */
    _defaultHidden?: BaseDefaultHidden;
    /** @internal */
    _defaultParentSelected?: boolean;
    /** @internal */
    _level?: number;
  };

/**
 * @beta
 */
export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  function TableRow(
    {
      children,
      _virtual,
      _parentIndex: parentIndex = 0,
      _index: index = 0,
      _subRows: subRows = [],
      _posinset: posinset = 1,
      _setsize: setsize = 1,
      _defaultHidden: defaultHidden,
      _defaultParentSelected: defaultParentSelected,
      _level: level = 1,
      id,
      className,
      subRow = false,
      selectable = true,
      defaultExpanded,
      defaultSelected,
      onClick,
      onDoubleClick,
      onKeyDown,
      onKeyUp,
      ...props
    },
    forwardedRef
  ) {
    const generatedId = useId();
    const rowId = id || generatedId;
    const rowRef = React.useRef<HTMLTableRowElement>(null);
    const focusScopeRef = React.useRef<TableRowContextFocusScope>(
      defaultTableRowContextProps.focusScopeRef.current
    );

    const {
      isEmptyBody,
      collapsible,
      maxDepth,
      activeRow,
      setActiveRow,
      selection,
      selectionColumnLabel,
      selectionAllInputLabel,
      selectionInputLabel,
      sortable,
    } = useTable();
    const { section } = useTableSection();

    const [suppressed, setSuppressed] = React.useState(true);
    const [skip, setSkip] = React.useState(false);
    const {
      focusedIn,
      focus,
      focusFirst,
      focusLast,
      focusPrevious,
      focusNext,
    } = useFocusScope(
      rowRef,
      React.useMemo(
        () => ({
          skip,
          click: section === "body" && !subRow && selection !== undefined,
          suppressed,
          groups: [{ name: sectionRowTag(section) }],
        }),
        [subRow, section, selection, suppressed, skip]
      )
    );

    React.useEffect(() => {
      focusScopeRef.current.row.focus = focus;
    }, [focus]);

    React.useEffect(() => {
      if (focusedIn) {
        setActiveRow(
          section === "head" ? defaultTableContextProps.activeRow : index
        );
      }
    }, [index, setActiveRow, section, focusedIn]);

    React.useEffect(() => {
      if (isEmptyBody) setActiveRow(defaultTableContextProps.activeRow);
    }, [isEmptyBody, setActiveRow]);

    const {
      selectable: selectableTable,
      selectedAll,
      checkAll,
      swapAll,
    } = useTableBaseState();

    const {
      expanded,
      selected,
      hidden,
      expand,
      collapse,
      toggle,
      select,
      swap,
    } = useTableRowState({
      id: rowId,
      parentIndex,
      index,
      subRows,
      defaultExpanded,
      defaultHidden,
      selectable,
      defaultSelected,
      defaultParentSelected,
    });

    const active = activeRow === index;

    React.useEffect(() => {
      setSuppressed(!active);
    }, [active]);

    React.useEffect(() => {
      setSkip(hidden);
    }, [hidden]);

    React.useEffect(() => {
      if (active && hidden) setActiveRow(parentIndex);
    }, [parentIndex, setActiveRow, hidden, active]);

    const CollapsibleIcon = expanded ? ChevronUpIcon : ChevronDownIcon;

    // All subrows (level > 1) widen the first data cell's colSpan by one
    // (2 by default, or the consumer's colSpan + 1) with
    // level-based indentation. Expandable subrows render the chevron inline
    // inside the first cell. This ensures root-level text aligns with
    // child-level chevrons, matching the Figma spec.
    const isSubRow = collapsible && level > 1;

    const validChildren = getValidChildren<TableCellProps>(children, true);

    return (
      <TableRowProvider
        suppressed={suppressed}
        skip={skip}
        index={index}
        focusScopeRef={focusScopeRef}
      >
        <BaseTableRow
          {...props}
          ref={mergeRefs(forwardedRef, rowRef)}
          id={rowId}
          className={cx(className, styles.row)}
          role={section === "body" ? "row" : undefined}
          tabIndex={active ? 0 : -1}
          hidden={hidden}
          aria-selected={(selected && !subRow) || undefined}
          aria-expanded={expanded}
          data-state-parent-selected={selected && subRow ? true : undefined}
          aria-level={section === "body" ? level : undefined}
          aria-posinset={section === "body" ? posinset : undefined}
          aria-setsize={section === "body" ? setsize : undefined}
          onClick={event => {
            onClick?.(event);

            select();
            if (section === "body") swap();
          }}
          onDoubleClick={event => {
            onDoubleClick?.(event);

            toggle();
          }}
          onKeyDown={event => {
            onKeyDown?.(event);

            switch (event.key) {
              case "ArrowLeft":
                if (expanded) collapse();
                break;
              case "ArrowRight":
                if (expanded === false) {
                  expand();
                } else {
                  focusScopeRef.current.cell.focusFirst();
                }
                break;
              case "ArrowUp": {
                let onOutOfBounds: FocusScopeOutOfBoundsCallback | undefined =
                  undefined;

                if (sortable || selection === "multiple") {
                  onOutOfBounds = ({ first }) => {
                    if (!first) return;

                    // Focus the first head column
                    focusFirst({
                      name: rowCellTag(HEAD_ROW_INDEX),
                      tabbable: true,
                    });
                  };
                }

                focusPrevious({ onOutOfBounds });
                break;
              }
              case "ArrowDown":
                focusNext();
                break;
              case "Home":
                focusFirst();
                break;
              case "End":
                focusLast();
                break;
              case "Space":
                if (event.target === rowRef.current) event.preventDefault(); // Prevent scroll
                break;
            }
          }}
          onKeyUp={event => {
            onKeyUp?.(event);

            if (
              (event.target === rowRef.current || event.shiftKey) &&
              event.code === "Space"
            ) {
              select();
              if (section === "head") swapAll();
              if (section === "body") swap();
            }

            if (event.ctrlKey && event.code === "KeyA") checkAll();
          }}
        >
          {selectableTable && (
            <TableCell
              _virtual
              _selectable
              _index={collapsible ? -2 : -1}
              noStretch
              onKeyUp={event => {
                if (event.ctrlKey && event.code === "Space") {
                  event.preventDefault(); // Prevent the native events

                  checkAll();
                }
              }}
            >
              {section === "head" && selectionColumnLabel && (
                <VisuallyHidden>{selectionColumnLabel}</VisuallyHidden>
              )}
              {selection === "single" && selected !== undefined && !subRow && (
                <Radio
                  checked={selected}
                  buttonProps={{ "aria-controls": rowId }}
                  aria-label={selectionInputLabel}
                />
              )}
              {selection === "multiple" && section === "head" && (
                <Checkbox
                  checked={selectedAll}
                  buttonProps={{ "aria-controls": rowId }}
                  aria-label={selectionAllInputLabel}
                  onClick={swapAll}
                />
              )}
              {selection === "multiple" &&
                selected !== undefined &&
                !subRow && (
                  <Checkbox
                    checked={selected}
                    buttonProps={{ "aria-controls": rowId }}
                    aria-label={selectionInputLabel}
                  />
                )}
            </TableCell>
          )}
          {collapsible && !isSubRow && (
            <TableCell
              _virtual
              _collapsible
              _index={-1}
              noStretch
              aria-hidden
              style={{
                boxSizing: maxDepth > 0 ? "border-box" : undefined,
                minWidth:
                  maxDepth > 0
                    ? `calc(${themeVars.table.paddingStartEnd.cell} * 2 + ${themeVars.size.dimension[24]})`
                    : undefined,
              }}
            >
              {expanded !== undefined ? (
                <IconButton
                  as="div"
                  className={styles.collapsibleIconButton}
                  icon={<CollapsibleIcon className={styles.collapsibleIcon} />}
                  variant="ghost"
                  size="sm"
                  aria-hidden
                  onClick={event => {
                    event.stopPropagation(); // Prevent selection
                    toggle();
                  }}
                />
              ) : null}
            </TableCell>
          )}
          {validChildren.map((child, index) => {
            if (isSubRow && index === 0) {
              const isExpandable = expanded !== undefined;

              const cellChildren = isExpandable ? (
                <Stack direction="row" align="center">
                  <IconButton
                    as="div"
                    className={cx(
                      styles.collapsibleIconButton,
                      styles.collapsibleInlineIconButton
                    )}
                    icon={
                      <CollapsibleIcon className={styles.collapsibleIcon} />
                    }
                    variant="ghost"
                    size="sm"
                    aria-hidden
                    tabIndex={-1}
                    onClick={event => {
                      event.stopPropagation(); // Prevent selection
                      toggle();
                    }}
                  />
                  <div className={styles.collapsibleInlineCellContent}>
                    {child.props.children}
                  </div>
                </Stack>
              ) : (
                child.props.children
              );

              const consumerColSpan = child.props.colSpan;
              const dataColSpan =
                typeof consumerColSpan === "number" &&
                Number.isInteger(consumerColSpan) &&
                consumerColSpan > 0
                  ? consumerColSpan
                  : 1;

              return React.cloneElement(child, {
                _index: index,
                colSpan: dataColSpan + 1,
                style: {
                  ...child.props.style,
                  paddingInlineStart: `calc(${level - 1} * (${themeVars.table.paddingStartEnd.cell} * 2 + ${themeVars.size.dimension[24]}) + ${themeVars.table.paddingStartEnd.cell})`,
                },
                children: cellChildren,
              });
            }
            return React.cloneElement(child, { _index: index });
          })}
        </BaseTableRow>
      </TableRowProvider>
    );
  }
);

type RadioProps = Omit<BaseRadioProps, "value"> & {
  checked: BaseSelected;
};

// Copy of standalone `Radio` component to prevent issues with focus management. It reuses the existing types and styles.
export const Radio = React.forwardRef<HTMLDivElement, RadioProps>(
  function Radio(
    {
      className,
      size = "md",
      checked,
      "aria-label": ariaLabel,
      buttonProps,
      ...props
    },
    ref
  ) {
    return (
      <div
        {...props}
        ref={ref}
        className={cx(baseRadioStyles.radioRoot({ size }), className)}
      >
        <button
          {...buttonProps}
          className={cx(
            baseRadioStyles.control({ size, hasLabel: false }),
            buttonProps?.className
          )}
          type="button"
          role="radio"
          aria-label={ariaLabel}
          aria-checked={checked}
          data-state={checked ? "checked" : "unchecked"}
        >
          {checked && (
            <span className={baseRadioStyles.indicator} data-state="checked" />
          )}
        </button>
      </div>
    );
  }
);
