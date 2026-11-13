import { renderHook, act } from "@testing-library/react";
import usePagination, { type UsePaginationItem } from "./usePagination";

describe("usePagination", () => {
  describe("basic rendering", () => {
    it("returns default items for count=1", () => {
      const { result } = renderHook(() => usePagination({ count: 1 }));
      const types = result.current.items.map(i => i.type);
      expect(types).toContain("previous");
      expect(types).toContain("next");
      expect(types).toContain("page");
    });

    it("defaults to page 1", () => {
      const { result } = renderHook(() => usePagination({ count: 5 }));
      const selectedItem = result.current.items.find(i => i.selected);
      expect(selectedItem).toBeDefined();
      expect(selectedItem!.page).toBe(1);
    });

    it("respects defaultPage prop", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, defaultPage: 3 })
      );
      const selectedItem = result.current.items.find(i => i.selected);
      expect(selectedItem!.page).toBe(3);
    });

    it("respects controlled page prop", () => {
      const { result } = renderHook(() => usePagination({ count: 5, page: 4 }));
      const selectedItem = result.current.items.find(i => i.selected);
      expect(selectedItem!.page).toBe(4);
    });
  });

  describe("button visibility", () => {
    it("hides previous button when hidePrevButton is true", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, hidePrevButton: true })
      );
      const types = result.current.items.map(i => i.type);
      expect(types).not.toContain("previous");
    });

    it("hides next button when hideNextButton is true", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, hideNextButton: true })
      );
      const types = result.current.items.map(i => i.type);
      expect(types).not.toContain("next");
    });

    it("shows first button when showFirstButton is true", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, showFirstButton: true })
      );
      const types = result.current.items.map(i => i.type);
      expect(types).toContain("first");
    });

    it("shows last button when showLastButton is true", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, showLastButton: true })
      );
      const types = result.current.items.map(i => i.type);
      expect(types).toContain("last");
    });
  });

  describe("disabled state", () => {
    it("disables all items when disabled is true", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, disabled: true })
      );
      result.current.items.forEach(item => {
        expect(item.disabled).toBe(true);
      });
    });

    it("disables previous button on first page", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, defaultPage: 1 })
      );
      const prevItem = result.current.items.find(i => i.type === "previous");
      expect(prevItem!.disabled).toBe(true);
    });

    it("disables next button on last page", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, defaultPage: 5 })
      );
      const nextItem = result.current.items.find(i => i.type === "next");
      expect(nextItem!.disabled).toBe(true);
    });

    it("does not disable previous button on middle page", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, defaultPage: 3 })
      );
      const prevItem = result.current.items.find(i => i.type === "previous");
      expect(prevItem!.disabled).toBe(false);
    });

    it("does not disable next button on middle page", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, defaultPage: 3 })
      );
      const nextItem = result.current.items.find(i => i.type === "next");
      expect(nextItem!.disabled).toBe(false);
    });

    it("disables first button on first page", () => {
      const { result } = renderHook(() =>
        usePagination({
          count: 5,
          defaultPage: 1,
          showFirstButton: true,
        })
      );
      const firstItem = result.current.items.find(i => i.type === "first");
      expect(firstItem!.disabled).toBe(true);
    });

    it("disables last button on last page", () => {
      const { result } = renderHook(() =>
        usePagination({
          count: 5,
          defaultPage: 5,
          showLastButton: true,
        })
      );
      const lastItem = result.current.items.find(i => i.type === "last");
      expect(lastItem!.disabled).toBe(true);
    });
  });

  describe("ellipsis", () => {
    it("shows start ellipsis when page is far from start", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 20, defaultPage: 10 })
      );
      const types = result.current.items.map(i => i.type);
      expect(types).toContain("start-ellipsis");
    });

    it("shows end ellipsis when page is far from end", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 20, defaultPage: 10 })
      );
      const types = result.current.items.map(i => i.type);
      expect(types).toContain("end-ellipsis");
    });

    it("does not show ellipsis for small page counts", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, defaultPage: 3 })
      );
      const types = result.current.items.map(i => i.type);
      expect(types).not.toContain("start-ellipsis");
      expect(types).not.toContain("end-ellipsis");
    });

    it("shows only end ellipsis when on first page with many pages", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 20, defaultPage: 1 })
      );
      const types = result.current.items.map(i => i.type);
      expect(types).not.toContain("start-ellipsis");
      expect(types).toContain("end-ellipsis");
    });

    it("shows only start ellipsis when on last page with many pages", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 20, defaultPage: 20 })
      );
      const types = result.current.items.map(i => i.type);
      expect(types).toContain("start-ellipsis");
      expect(types).not.toContain("end-ellipsis");
    });
  });

  describe("boundaryCount and siblingCount", () => {
    it("respects boundaryCount", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 20, defaultPage: 10, boundaryCount: 2 })
      );
      const pageItems = result.current.items
        .filter(i => i.type === "page")
        .map(i => i.page);
      // Should include pages 1,2 and 19,20 at boundaries
      expect(pageItems).toContain(1);
      expect(pageItems).toContain(2);
      expect(pageItems).toContain(19);
      expect(pageItems).toContain(20);
    });

    it("respects siblingCount", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 20, defaultPage: 10, siblingCount: 2 })
      );
      const pageItems = result.current.items
        .filter(i => i.type === "page")
        .map(i => i.page);
      // Should include pages 8,9,10,11,12 as siblings
      expect(pageItems).toContain(8);
      expect(pageItems).toContain(9);
      expect(pageItems).toContain(10);
      expect(pageItems).toContain(11);
      expect(pageItems).toContain(12);
    });

    it("handles boundaryCount=0", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 20, defaultPage: 10, boundaryCount: 0 })
      );
      const pageItems = result.current.items
        .filter(i => i.type === "page")
        .map(i => i.page);
      // boundaryCount=0 eliminates the first/last-page anchors, so the
      // page list must not include boundary pages 1 / 20, only the
      // siblings around defaultPage 10.
      expect(pageItems).not.toContain(1);
      expect(pageItems).not.toContain(20);
      expect(pageItems).toContain(10);
    });
  });

  describe("onClick behavior", () => {
    it("calls onChange when a page is clicked (uncontrolled)", () => {
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        usePagination({ count: 5, onChange })
      );
      const page2 = result.current.items.find(
        i => i.type === "page" && i.page === 2
      );
      act(() => {
        page2!.onClick({} as React.MouseEvent<HTMLButtonElement>);
      });
      expect(onChange).toHaveBeenCalledWith(2, expect.anything());
    });

    it("calls onChange when next is clicked", () => {
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        usePagination({ count: 5, onChange })
      );
      const next = result.current.items.find(i => i.type === "next");
      act(() => {
        next!.onClick({} as React.MouseEvent<HTMLButtonElement>);
      });
      expect(onChange).toHaveBeenCalledWith(2, expect.anything());
    });

    it("calls onChange when previous is clicked from page 3", () => {
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        usePagination({ count: 5, defaultPage: 3, onChange })
      );
      const prev = result.current.items.find(i => i.type === "previous");
      act(() => {
        prev!.onClick({} as React.MouseEvent<HTMLButtonElement>);
      });
      expect(onChange).toHaveBeenCalledWith(2, expect.anything());
    });

    it("calls onChange with page 1 when first is clicked", () => {
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        usePagination({
          count: 5,
          defaultPage: 3,
          showFirstButton: true,
          onChange,
        })
      );
      const first = result.current.items.find(i => i.type === "first");
      act(() => {
        first!.onClick({} as React.MouseEvent<HTMLButtonElement>);
      });
      expect(onChange).toHaveBeenCalledWith(1, expect.anything());
    });

    it("calls onChange with last page when last is clicked", () => {
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        usePagination({
          count: 5,
          defaultPage: 3,
          showLastButton: true,
          onChange,
        })
      );
      const last = result.current.items.find(i => i.type === "last");
      act(() => {
        last!.onClick({} as React.MouseEvent<HTMLButtonElement>);
      });
      expect(onChange).toHaveBeenCalledWith(5, expect.anything());
    });

    it("updates page state in uncontrolled mode", () => {
      const { result } = renderHook(() => usePagination({ count: 5 }));
      const page3 = result.current.items.find(
        i => i.type === "page" && i.page === 3
      );
      act(() => {
        page3!.onClick({} as React.MouseEvent<HTMLButtonElement>);
      });
      const selectedItem = result.current.items.find(i => i.selected);
      expect(selectedItem!.page).toBe(3);
    });

    it("does not update page state in controlled mode", () => {
      const { result } = renderHook(() => usePagination({ count: 5, page: 1 }));
      const page3 = result.current.items.find(
        i => i.type === "page" && i.page === 3
      );
      act(() => {
        page3!.onClick({} as React.MouseEvent<HTMLButtonElement>);
      });
      const selectedItem = result.current.items.find(i => i.selected);
      expect(selectedItem!.page).toBe(1);
    });

    it("ellipsis onClick does not call onChange (page is null)", () => {
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        usePagination({ count: 20, defaultPage: 10, onChange })
      );
      const ellipsis = result.current.items.find(
        i => i.type === "start-ellipsis"
      );
      act(() => {
        ellipsis!.onClick({} as React.MouseEvent<HTMLButtonElement>);
      });
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("page mapping", () => {
    it("first button has page 1", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, showFirstButton: true })
      );
      const first = result.current.items.find(i => i.type === "first");
      expect(first!.page).toBe(1);
    });

    it("last button has page equal to count", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, showLastButton: true })
      );
      const last = result.current.items.find(i => i.type === "last");
      expect(last!.page).toBe(5);
    });

    it("previous button has page = current - 1", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, defaultPage: 3 })
      );
      const prev = result.current.items.find(i => i.type === "previous");
      expect(prev!.page).toBe(2);
    });

    it("next button has page = current + 1", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 5, defaultPage: 3 })
      );
      const next = result.current.items.find(i => i.type === "next");
      expect(next!.page).toBe(4);
    });

    it("ellipsis has null page", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 20, defaultPage: 10 })
      );
      const ellipsis = result.current.items.find(
        i => i.type === "start-ellipsis"
      );
      expect(ellipsis!.page).toBeNull();
    });
  });

  describe("edge cases with boundary and count interactions", () => {
    it("handles count less than boundaryCount*2+1", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 3, boundaryCount: 2 })
      );
      const pageItems = result.current.items.filter(i => i.type === "page");
      expect(pageItems.length).toBeGreaterThanOrEqual(1);
    });

    it("shows intermediate page instead of start-ellipsis when close enough", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 8, defaultPage: 4 })
      );
      const types = result.current.items.map(i => i.type);
      // Should not have start-ellipsis when siblingsStart is close to boundaryCount+2
      expect(types).not.toContain("start-ellipsis");
    });

    it("shows intermediate page instead of end-ellipsis when close enough", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 8, defaultPage: 5 })
      );
      const types = result.current.items.map(i => i.type);
      expect(types).not.toContain("end-ellipsis");
    });
  });

  describe("item sequence", () => {
    const symbol: Record<string, string> = {
      first: "«",
      previous: "<",
      next: ">",
      last: "»",
      "start-ellipsis": "…",
      "end-ellipsis": "…",
    };
    const describeItems = (items: UsePaginationItem[]) =>
      items
        .map(i =>
          i.type !== "page"
            ? symbol[i.type]
            : i.selected
              ? `[${i.page}]`
              : `${i.page}`
        )
        .join(" ");

    // [count, page, boundaryCount, siblingCount, expected]
    it.each([
      [0, 1, 1, 1, "< >"],
      [1, 1, 1, 1, "< [1] >"],
      [2, 2, 1, 1, "< 1 [2] >"],
      [5, 3, 1, 1, "< 1 2 [3] 4 5 >"],
      [7, 1, 1, 1, "< [1] 2 3 4 5 6 7 >"],
      [7, 4, 1, 1, "< 1 2 3 [4] 5 6 7 >"],
      [8, 1, 1, 1, "< [1] 2 3 4 5 … 8 >"],
      [8, 4, 1, 1, "< 1 2 3 [4] 5 … 8 >"],
      [8, 5, 1, 1, "< 1 … 4 [5] 6 7 8 >"],
      [8, 8, 1, 1, "< 1 … 4 5 6 7 [8] >"],
      [10, 1, 1, 1, "< [1] 2 3 4 5 … 10 >"],
      [10, 4, 1, 1, "< 1 2 3 [4] 5 … 10 >"],
      [10, 5, 1, 1, "< 1 … 4 [5] 6 … 10 >"],
      [10, 6, 1, 1, "< 1 … 5 [6] 7 … 10 >"],
      [10, 7, 1, 1, "< 1 … 6 [7] 8 9 10 >"],
      [10, 10, 1, 1, "< 1 … 6 7 8 9 [10] >"],
      [20, 10, 0, 1, "< … 9 [10] 11 … >"],
      [20, 1, 0, 1, "< [1] 2 3 4 … >"],
      [20, 20, 0, 0, "< … 19 [20] >"],
      [20, 10, 0, 0, "< … [10] … >"],
      [20, 10, 1, 0, "< 1 … [10] … 20 >"],
      [20, 10, 2, 2, "< 1 2 … 8 9 [10] 11 12 … 19 20 >"],
      [20, 3, 2, 2, "< 1 2 [3] 4 5 6 7 8 … 19 20 >"],
      [20, 18, 2, 2, "< 1 2 … 13 14 15 16 17 [18] 19 20 >"],
      [5, 3, 3, 1, "< 1 2 [3] 4 5 >"],
      [9, 5, 1, 3, "< 1 2 3 4 [5] 6 7 8 9 >"],
      [11, 6, 1, 3, "< 1 2 3 4 5 [6] 7 8 9 10 11 >"],
    ])(
      "count=%i page=%i boundaryCount=%i siblingCount=%i -> %s",
      (count, page, boundaryCount, siblingCount, expected) => {
        const { result } = renderHook(() =>
          usePagination({ count, page, boundaryCount, siblingCount })
        );
        expect(describeItems(result.current.items)).toBe(expected);
      }
    );

    it("puts first and last buttons outside previous and next", () => {
      const { result } = renderHook(() =>
        usePagination({
          count: 3,
          page: 2,
          showFirstButton: true,
          showLastButton: true,
        })
      );
      expect(describeItems(result.current.items)).toBe("« < 1 [2] 3 > »");
    });
  });

  describe("item fields", () => {
    it("disables every navigation button when count is 0", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 0, showFirstButton: true, showLastButton: true })
      );
      expect(result.current.items.map(i => [i.type, i.disabled])).toEqual([
        ["first", true],
        ["previous", true],
        ["next", true],
        ["last", true],
      ]);
    });

    it("enables first and previous but not next and last on the last page", () => {
      const { result } = renderHook(() =>
        usePagination({
          count: 3,
          page: 3,
          showFirstButton: true,
          showLastButton: true,
        })
      );
      const disabledByType = Object.fromEntries(
        result.current.items
          .filter(i => i.type !== "page")
          .map(i => [i.type, i.disabled])
      );
      expect(disabledByType).toEqual({
        first: false,
        previous: false,
        next: true,
        last: true,
      });
    });

    it("sets aria-current only on the selected page", () => {
      const { result } = renderHook(() => usePagination({ count: 3, page: 2 }));
      const ariaCurrent = result.current.items.map(
        i => (i as { "aria-current"?: string })["aria-current"]
      );
      expect(ariaCurrent).toEqual([
        undefined,
        undefined,
        "page",
        undefined,
        undefined,
      ]);
    });

    it("keeps ellipses enabled unless the component is disabled", () => {
      const { result } = renderHook(() =>
        usePagination({ count: 20, page: 10 })
      );
      const ellipses = result.current.items.filter(i =>
        i.type.endsWith("ellipsis")
      );
      expect(ellipses).toHaveLength(2);
      ellipses.forEach(i => {
        expect(i.disabled).toBe(false);
        expect(i.selected).toBe(false);
      });
    });
  });
});
