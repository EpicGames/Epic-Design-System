// Copied from MUI and made some changes for EDS.
"use client";

import type React from "react";
import { useControlled } from "./useControlled";

interface UsePaginationProps {
  /**
   * Number of always visible pages at the beginning and end.
   * @default 1
   */
  boundaryCount?: number;
  /**
   * The name of the component where this hook is used.
   */
  componentName?: string;
  /**
   * The total number of pages.
   * @default 1
   */
  count?: number;
  /**
   * The page selected by default when the component is uncontrolled.
   * @default 1
   */
  defaultPage?: number;
  /**
   * If `true`, the component is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * If `true`, hide the next-page button.
   * @default false
   */
  hideNextButton?: boolean;
  /**
   * If `true`, hide the previous-page button.
   * @default false
   */
  hidePrevButton?: boolean;
  /**
   * Callback fired when a page is clicked.
   */
  onChange?: (page: number, event: React.MouseEvent<HTMLButtonElement>) => void;
  /**
   * The current page. Unlike `TablePagination`, which starts numbering from `0`, this pagination starts from `1`.
   */
  page?: number;
  /**
   * If `true`, show the first-page button.
   * @default false
   */
  showFirstButton?: boolean;
  /**
   * If `true`, show the last-page button.
   * @default false
   */
  showLastButton?: boolean;
  /**
   * Number of always visible pages before and after the current page.
   * @default 1
   */
  siblingCount?: number;
}

export interface UsePaginationItem {
  onClick: React.ReactEventHandler;
  type:
    | "page"
    | "first"
    | "last"
    | "next"
    | "previous"
    | "start-ellipsis"
    | "end-ellipsis";
  page: number | null;
  selected: boolean;
  disabled: boolean;
}

interface UsePaginationResult {
  items: UsePaginationItem[];
}

export default function usePagination({
  boundaryCount = 1,
  componentName = "Pagination",
  count = 1,
  page: pageProp,
  defaultPage = pageProp === undefined ? 1 : undefined,
  disabled = false,
  hideNextButton = false,
  hidePrevButton = false,
  onChange: handleChange,
  showFirstButton = false,
  showLastButton = false,
  siblingCount = 1,
  ...other
}: UsePaginationProps) {
  const [page, setPageState] = useControlled<
    number,
    number,
    React.MouseEvent<HTMLButtonElement>
  >({
    value: pageProp,
    defaultValue: defaultPage,
    componentName,
    stateVariableName: "page",
  });

  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    value: number
  ) => {
    if (!pageProp) {
      setPageState(value);
    }
    if (handleChange) {
      handleChange(value, event);
    }
  };

  // https://dev.to/namirsab/comment/2050
  const range = (start: number, end: number) => {
    const length = end - start + 1;
    return Array.from({ length }, (_, i) => start + i);
  };

  const startPages = range(1, Math.min(boundaryCount, count));
  const endPages = range(
    Math.max(count - boundaryCount + 1, boundaryCount + 1),
    count
  );

  const siblingsStart = Math.max(
    Math.min(
      // Natural start
      page! - siblingCount,
      // Lower boundary when page is high
      count - boundaryCount - siblingCount * 2 - 1
    ),
    // Greater than startPages
    boundaryCount + 2
  );

  const siblingsEnd = Math.min(
    Math.max(
      // Natural end
      page! + siblingCount,
      // Upper boundary when page is low
      boundaryCount + siblingCount * 2 + 2
    ),
    // Less than endPages
    count - boundaryCount - 1
  );

  // Basic list of items to render
  // for example itemList = ['first', 'previous', 1, 'ellipsis', 4, 5, 6, 'ellipsis', 10, 'next', 'last']
  const itemList: (number | string)[] = [
    ...(showFirstButton ? ["first"] : []),
    ...(hidePrevButton ? [] : ["previous"]),
    ...startPages,

    // Start ellipsis

    ...(siblingsStart > boundaryCount + 2
      ? ["start-ellipsis"]
      : boundaryCount + 1 < count - boundaryCount
        ? [boundaryCount + 1]
        : []),

    // Sibling pages
    ...range(siblingsStart, siblingsEnd),

    // End ellipsis

    ...(siblingsEnd < count - boundaryCount - 1
      ? ["end-ellipsis"]
      : count - boundaryCount > boundaryCount
        ? [count - boundaryCount]
        : []),

    ...endPages,
    ...(hideNextButton ? [] : ["next"]),
    ...(showLastButton ? ["last"] : []),
  ];

  // Map the button type to its page number
  const buttonPage = (type: string) => {
    switch (type) {
      case "first":
        return 1;
      case "previous":
        return page! - 1;
      case "next":
        return page! + 1;
      case "last":
        return count;
      default:
        return null;
    }
  };

  // Convert the basic item list to PaginationItem props objects
  const items: UsePaginationItem[] = itemList.map(item => {
    return typeof item === "number"
      ? {
          onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
            handleClick(event, item);
          },
          type: "page" as UsePaginationItem["type"],
          page: item,
          selected: item === page,
          disabled,
          "aria-current": item === page ? "page" : undefined,
        }
      : {
          onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
            const itemPage = buttonPage(item);
            if (itemPage !== null) handleClick(event, itemPage);
          },
          type: item as UsePaginationItem["type"],
          page: buttonPage(item),
          selected: false,
          disabled:
            disabled ||
            (!item.includes("ellipsis") &&
              (item === "next" || item === "last"
                ? page! >= count
                : page! <= 1)),
        };
  });

  const result: UsePaginationResult = {
    items,
    ...other,
  };

  return result;
}
