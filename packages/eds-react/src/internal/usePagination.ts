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

type ClickEvent = React.MouseEvent<HTMLButtonElement>;
type Item = UsePaginationItem & { "aria-current"?: "page" | undefined };

const ignoreClick = () => {};

export default function usePagination({
  boundaryCount = 1,
  componentName = "Pagination",
  count = 1,
  page: pageProp,
  defaultPage = pageProp === undefined ? 1 : undefined,
  disabled = false,
  hideNextButton = false,
  hidePrevButton = false,
  onChange,
  showFirstButton = false,
  showLastButton = false,
  siblingCount = 1,
  ...rest
}: UsePaginationProps): UsePaginationResult {
  const [currentPage, setPage] = useControlled<number, number, ClickEvent>({
    value: pageProp,
    defaultValue: defaultPage,
    componentName,
    stateVariableName: "page",
  });
  // Defined unless a controlled `page` prop is later removed, which useControlled warns about.
  const page = currentPage!;

  const list: Item[] = [];
  const clickTo = (target: number) => (event: ClickEvent) => {
    if (!pageProp) setPage(target);
    onChange?.(target, event);
  };
  const addPages = (from: number, to: number) => {
    for (let n = from; n <= to; n++) {
      const selected = n === page;
      list.push({
        onClick: clickTo(n),
        type: "page",
        page: n,
        selected,
        disabled,
        "aria-current": selected ? "page" : undefined,
      });
    }
  };
  const addButton = (
    type: "first" | "previous" | "next" | "last",
    target: number,
    atEnd: boolean
  ) =>
    list.push({
      onClick: clickTo(target),
      type,
      page: target,
      selected: false,
      disabled: disabled || atEnd,
    });
  const addEllipsis = (type: "start-ellipsis" | "end-ellipsis") =>
    list.push({
      onClick: ignoreClick,
      type,
      page: null,
      selected: false,
      disabled,
    });

  // Layout: [1..b] [gap] [window around page] [gap] [count-b+1..count].
  // Each gap slot is one position wide: it shows its page when the window
  // reaches it and an ellipsis otherwise. The window stays between the gaps.
  const gapBefore = boundaryCount + 1;
  const gapAfter = count - boundaryCount;
  const windowMin = gapBefore + 1;
  const windowMax = gapAfter - 1;
  const windowStart = Math.max(
    windowMin,
    Math.min(page - siblingCount, windowMax - 2 * siblingCount)
  );
  const windowEnd = Math.min(
    windowMax,
    Math.max(page + siblingCount, windowMin + 2 * siblingCount)
  );

  if (showFirstButton) addButton("first", 1, page <= 1);
  if (!hidePrevButton) addButton("previous", page - 1, page <= 1);
  addPages(1, Math.min(boundaryCount, count));
  if (windowStart > windowMin) addEllipsis("start-ellipsis");
  else if (gapBefore < gapAfter) addPages(gapBefore, gapBefore);
  addPages(windowStart, windowEnd);
  if (windowEnd < windowMax) addEllipsis("end-ellipsis");
  else if (gapAfter > boundaryCount) addPages(gapAfter, gapAfter);
  addPages(Math.max(gapAfter + 1, gapBefore), count);
  if (!hideNextButton) addButton("next", page + 1, page >= count);
  if (showLastButton) addButton("last", count, page >= count);
  return { items: list, ...rest };
}
