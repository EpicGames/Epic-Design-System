"use client";

import React from "react";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("TableBody");
import { type Icon } from "../Icon";
import { type ButtonProps } from "../Button";
import {
  TableBody as BaseTableBody,
  type TableBodyProps as BaseTableBodyProps,
} from "../base/Table";
import { useLocalization } from "../internal/useLocalization";
import { type IconIllustrationProps } from "../IconIllustration";
import { useTable } from "./TableContext";
import { TableSectionProvider } from "./TableSectionContext";
import { TableRow } from "./TableRow";
import { TableCell } from "./TableCell";
import { TableMessage } from "./TableMessage";
import * as styles from "./Table.css";

export type BaseLoading = boolean;
export type Loading = {
  /**
   * Whether to display the loading state indication in `TableCell`.
   */
  loading: BaseLoading;
};

type LoadingLabel = {
  /**
   * The a11y label for the loading state indication in `TableCell`.
   */
  loadingLabel: string;
};

export type MixedLoading = Partial<Loading & LoadingLabel>;

type EmptyMessage = {
  /** The message to display when there are no `TableRow` children. */
  emptyMessage: {
    /** The message icon. Pass the component instead of `JSX`. */
    icon?: typeof Icon;
    /** Props for the icon wrapper. */
    iconIllustrationProps?: Omit<IconIllustrationProps, "icon" | "size">;
    /** The message title. */
    title?: React.ReactNode;
    /** The message description. */
    description?: React.ReactNode;
    /** The message button. Pass the `label` property as `Button` children.  */
    button?: Omit<
      ButtonProps,
      "children" | "variant" | "size" | "loading" | "loadingLabel"
    > & {
      label: string;
    };
    /** Displays a circular indeterminate progress indicator. */
    loading?: boolean;
    /** ARIA label for loading indicator. */
    loadingLabel?: string;
  };
};

type EmptyLoadingRows = {
  /**
   * The generated rows display a loading state indication when there are no `TableRow` children and the `loading` property is `true`.
   * @default 5
   * */
  emptyLoadingRows: number;
};

/**
 * @beta
 */
export type TableBodyProps = BaseTableBodyProps &
  MixedLoading &
  Partial<EmptyLoadingRows> &
  Partial<EmptyMessage>;

/**
 * @beta
 */
export const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  TableBodyProps
>(function TableBody(props, ref) {
  const {
    children,
    loading,
    loadingLabel: _loadingLabel, // Exclude from rootProps.…
    emptyLoadingRows = 5,
    emptyMessage,
    ...rootProps
  } = props;

  const { loadingLabel } = useLocalization("TableBody", props);
  const { isEmptyBody, columns } = useTable();

  const {
    icon: Icon,
    title,
    description,
    loading: emptyMessageLoading,
    loadingLabel: emptyMessageLoadingLabel,
    iconIllustrationProps,
    button,
  } = emptyMessage || {};

  const hasEmptyMessage = Boolean(
    Icon || title || description || button?.label
  );

  if (loading && !loadingLabel) {
    logger.error("`loadingLabel` is required when `loading === true`.");
  }

  if (isEmptyBody && !hasEmptyMessage && !loading) {
    logger.warn(
      "Consider using the `emptyMessage` property if there are no results or in case of errors."
    );
  }

  return (
    <TableSectionProvider
      section="body"
      loading={loading}
      loadingLabel={loadingLabel}
    >
      <BaseTableBody {...rootProps} ref={ref}>
        {isEmptyBody ? (
          loading ? (
            Array.from({ length: emptyLoadingRows }).map((_, index) => (
              <TableRow
                _virtual
                _parentIndex={index}
                _index={index}
                _posinset={index + 1}
                _setsize={emptyLoadingRows}
                key={index}
              >
                {...Array.from({ length: columns }).map((_, index) => (
                  <TableCell _virtual _index={index} key={index} />
                ))}
              </TableRow>
            ))
          ) : hasEmptyMessage ? (
            <TableRow _virtual>
              <TableCell
                _virtual
                className={styles.emptyMessageCell}
                colSpan={100}
              >
                <TableMessage
                  icon={Icon}
                  iconIllustrationProps={iconIllustrationProps}
                  title={title}
                  description={description}
                  loading={emptyMessageLoading}
                  loadingLabel={emptyMessageLoadingLabel}
                  button={button}
                />
              </TableCell>
            </TableRow>
          ) : null
        ) : (
          children
        )}
      </BaseTableBody>
    </TableSectionProvider>
  );
});
