import React from "react";
import { renderHook, act, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { OptionsGroup, OutOfBoundsCallbackArgs } from "../types";
import { FocusScopeProvider } from "../FocusScopeContext";
import { type UseStateOptionsArg, useState } from "./useState";
import { useCache } from "./useCache";
import { useInteractions } from "./useInteractions";

const harness = {
  get scope() {
    return screen.getByTestId("scope");
  },
  get items() {
    return screen.queryAllByTestId("item");
  },
  get prevItem() {
    const node = this.items[0] || null;

    return {
      node,
      get tabbables() {
        return within(node).getAllByTestId("tabbable");
      },
    };
  },
  get item() {
    const node = this.items[1] || null;

    return {
      node,
      get tabbables() {
        return within(node).getAllByTestId("tabbable");
      },
    };
  },
  get nextItem() {
    const node = this.items[2] || null;

    return {
      node,
      get tabbables() {
        return within(node).getAllByTestId("tabbable");
      },
    };
  },
};

const group: OptionsGroup = { name: "paragraph" };
const groups: OptionsGroup[] = [group];

const FocusScope: React.FC<React.PropsWithChildren> = ({ children }) => {
  const ref = React.useRef<HTMLDivElement>(null);

  return (
    <FocusScopeProvider scopeRef={ref}>
      <div ref={ref} data-testid="scope">
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <p data-testid="item" tabIndex={0}>
          Prev item
          <button type="button" data-testid="tabbable">
            Tabbable item
          </button>
          <button type="button" data-testid="tabbable">
            Tabbable item
          </button>
        </p>
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <p data-testid="item" tabIndex={0}>
          Item
          <button type="button" data-testid="tabbable">
            Tabbable item
          </button>
          <button type="button" data-testid="tabbable">
            Tabbable item
          </button>
        </p>
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <p data-testid="item" tabIndex={0}>
          Next item
          <button type="button" data-testid="tabbable">
            Tabbable item
          </button>
          <button type="button" data-testid="tabbable">
            Tabbable item
          </button>
        </p>
        {children}
      </div>
    </FocusScopeProvider>
  );
};

const renderUseInteractions = (options: UseStateOptionsArg) =>
  renderHook(
    options => {
      const prevItem = harness.prevItem.node;
      const prevRef = React.useMemo(() => ({ current: prevItem }), [prevItem]);

      useCache(prevRef, useState(prevRef, options));

      const item = harness.item.node;
      const ref = React.useMemo(() => ({ current: item }), [item]);

      const state = useState(ref, options);
      useCache(ref, state);

      const nextItem = harness.nextItem.node;
      const nextRef = React.useMemo(() => ({ current: nextItem }), [nextItem]);

      useCache(nextRef, useState(nextRef, options));

      return {
        ...state,
        focus: useInteractions(ref, state),
      };
    },
    {
      wrapper: FocusScope,
      initialProps: options,
    }
  );

describe("<FocusScope />: useInteractions", () => {
  describe("handles focus state", () => {
    it("changes state on focus and blur events", async () => {
      const { result } = renderUseInteractions({ groups });

      // focus item
      act(() => harness.item.node.focus());

      expect(result.current.state.focused).toBe(true);
      expect(result.current.state.focusedIn).toBe(true);

      // focus item first tabbable
      await userEvent.tab();

      expect(result.current.state.focused).toBe(false);
      expect(result.current.state.focusedIn).toBe(true);

      // focus next item
      act(() => harness.nextItem.node.focus());

      expect(result.current.state.focused).toBe(false);
      expect(result.current.state.focusedIn).toBe(false);
    });

    it("should not trigger focus event on click", async () => {
      const { result } = renderUseInteractions({ groups });

      await userEvent.click(harness.item.node);

      expect(result.current.state.focused).toBe(false);
      expect(result.current.state.focusedIn).toBe(false);
    });

    it("should trigger focus event on click", async () => {
      const { result } = renderUseInteractions({ click: true, groups });

      await userEvent.click(harness.item.node);

      expect(result.current.state.focused).toBe(true);
      expect(result.current.state.focusedIn).toBe(true);
    });
  });

  describe("handles active state", () => {
    it("changes state on focus event", async () => {
      const { result } = renderUseInteractions({ groups });

      // focus item
      act(() => harness.item.node.focus());

      expect(result.current.state.active).toBe(true);
      expect(result.current.state.activeIn).toBe(true);

      // focus item first tabbable
      await userEvent.tab();

      expect(result.current.state.active).toBe(true);
      expect(result.current.state.activeIn).toBe(true);

      // focus next item
      act(() => harness.nextItem.node.focus());

      expect(result.current.state.active).toBe(true);
      expect(result.current.state.activeIn).toBe(true);
    });

    it("changes state on focus and blur events if focus event triggered by hook callback", () => {
      const { result } = renderUseInteractions({ groups });

      // focus item
      act(() => result.current.focus({ type: "self" }));

      expect(result.current.state.active).toBe(true);
      expect(result.current.state.activeIn).toBe(true);

      // focus item tabbable
      act(() => result.current.focus({ type: "self", tabbable: true }));

      expect(result.current.state.active).toBe(false);
      expect(result.current.state.activeIn).toBe(true);

      // focus next item
      act(() => result.current.focus({ type: "self" }));
      act(() => result.current.focus({ type: "next" }));

      expect(result.current.state.active).toBe(false);
      expect(result.current.state.activeIn).toBe(false);
    });

    it("should not trigger focus event on click", async () => {
      const { result } = renderUseInteractions({ groups });

      await userEvent.click(harness.item.node);

      expect(result.current.state.active).toBe(false);
      expect(result.current.state.activeIn).toBe(false);
    });
  });

  describe("handles tabbables", () => {
    it("changes tab index according to suppressed option", () => {
      const { rerender } = renderUseInteractions({ suppressed: true, groups });

      for (const tabbable of harness.item.tabbables) {
        expect(tabbable).toHaveAttribute("tabIndex", "-1");
      }

      rerender({ suppressed: false, groups });

      for (const tabbable of harness.item.tabbables) {
        expect(tabbable).toHaveAttribute("tabIndex", "0");
      }
    });

    it("changes tab index on blur event", async () => {
      const { result } = renderUseInteractions({
        suppressed: true,
        groups,
      });

      // focus item first tabbable
      act(() => result.current.focus({ type: "self", tabbable: true }));

      // move focus out
      await userEvent.tab();

      expect(harness.item.tabbables[0]).toHaveAttribute("tabIndex", "-1");
    });

    it("changes tab index on focus and blur events if focus event triggered by hook callback", () => {
      const { result } = renderUseInteractions({ suppressed: true, groups });

      // focus item first tabbable
      act(() => result.current.focus({ type: "self", tabbable: true }));

      expect(harness.item.tabbables[0]).toHaveAttribute("tabIndex", "0");

      // focus item second tabbable
      act(() => result.current.focus({ type: "next", tabbable: true }));

      expect(harness.item.tabbables[0]).toHaveAttribute("tabIndex", "-1");
    });
  });

  describe("handles focus callback", () => {
    describe("self", () => {
      it("focuses node", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => result.current.focus({ type: "self" }));
        expect(harness.item.node).toHaveFocus();
      });

      it("focuses first tabbable", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => result.current.focus({ type: "self", tabbable: true }));
        expect(harness.item.tabbables[0]).toHaveFocus();
      });
    });

    describe("first", () => {
      it("focuses node", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => result.current.focus({ type: "first" }));
        expect(harness.prevItem.node).toHaveFocus();
      });

      it("focuses first tabbable", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => result.current.focus({ type: "first", tabbable: true }));
        expect(harness.prevItem.tabbables[0]).toHaveFocus();
      });
    });

    describe("last", () => {
      it("focuses node", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => result.current.focus({ type: "last" }));
        expect(harness.nextItem.node).toHaveFocus();
      });

      it("focuses last tabbable", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => result.current.focus({ type: "last", tabbable: true }));
        expect(harness.nextItem.tabbables[1]).toHaveFocus();
      });
    });

    describe("previous", () => {
      it("focuses node", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => harness.item.node.focus());

        act(() => result.current.focus({ type: "previous" }));
        expect(harness.prevItem.node).toHaveFocus();
      });

      it("focuses tabbables", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => harness.item.node.focus());

        act(() => result.current.focus({ type: "previous", tabbable: true }));
        expect(harness.prevItem.tabbables[1]).toHaveFocus();

        act(() => result.current.focus({ type: "previous", tabbable: true }));
        expect(harness.prevItem.tabbables[0]).toHaveFocus();
      });

      it("focuses first tabbables", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => harness.nextItem.tabbables[1].focus());

        act(() =>
          result.current.focus({ type: "previous", tabbable: "first" })
        );
        expect(harness.item.tabbables[0]).toHaveFocus();

        act(() =>
          result.current.focus({ type: "previous", tabbable: "first" })
        );
        expect(harness.prevItem.tabbables[0]).toHaveFocus();
      });

      describe("out of bounds", () => {
        it("handles bounds", () => {
          const loop = false;
          const { result } = renderUseInteractions({
            groups: [{ ...group, loop }],
          });

          // focus first group item
          act(() => harness.prevItem.node.focus());

          const onOutOfBounds = jest.fn();
          const onOutOfBoundsArgs: OutOfBoundsCallbackArgs = {
            first: true,
            last: false,
            loop,
          };

          act(() => result.current.focus({ type: "previous", onOutOfBounds }));
          // must stay on the same item
          expect(harness.prevItem.node).toHaveFocus();
          expect(onOutOfBounds).toHaveBeenLastCalledWith(onOutOfBoundsArgs);

          // focus first group item tabbable
          act(() => harness.prevItem.tabbables[0].focus());

          act(() =>
            result.current.focus({
              type: "previous",
              tabbable: true,
              onOutOfBounds,
            })
          );
          // must stay on the same item tabbable
          expect(harness.prevItem.tabbables[0]).toHaveFocus();
          expect(onOutOfBounds).toHaveBeenLastCalledWith(onOutOfBoundsArgs);
        });

        it("handles loop", () => {
          const loop = true;
          const { result } = renderUseInteractions({
            groups: [{ ...group, loop }],
          });

          // focus first group item
          act(() => harness.prevItem.node.focus());

          const onOutOfBounds = jest.fn();
          const onOutOfBoundsArgs: OutOfBoundsCallbackArgs = {
            first: true,
            last: false,
            loop,
          };

          act(() => result.current.focus({ type: "previous", onOutOfBounds }));
          // move focus to the last group item
          expect(harness.nextItem.node).toHaveFocus();
          expect(onOutOfBounds).toHaveBeenLastCalledWith(onOutOfBoundsArgs);

          // focus first group item tabbable
          act(() => harness.prevItem.tabbables[0].focus());

          act(() =>
            result.current.focus({
              type: "previous",
              tabbable: true,
              onOutOfBounds,
            })
          );
          // move focus to the last group item tabbable
          expect(harness.nextItem.tabbables[1]).toHaveFocus();
          expect(onOutOfBounds).toHaveBeenLastCalledWith(onOutOfBoundsArgs);
        });
      });
    });

    describe("next", () => {
      it("focuses node", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => harness.item.node.focus());

        act(() => result.current.focus({ type: "next" }));
        expect(harness.nextItem.node).toHaveFocus();
      });

      it("focuses tabbables", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => harness.item.node.focus());

        act(() => result.current.focus({ type: "next", tabbable: true }));
        expect(harness.nextItem.tabbables[0]).toHaveFocus();

        act(() => result.current.focus({ type: "next", tabbable: true }));
        expect(harness.nextItem.tabbables[1]).toHaveFocus();
      });

      it("focuses first tabbables", () => {
        const { result } = renderUseInteractions({ groups });

        act(() => harness.prevItem.tabbables[1].focus());

        act(() => result.current.focus({ type: "next", tabbable: "first" }));
        expect(harness.item.tabbables[0]).toHaveFocus();

        act(() => result.current.focus({ type: "next", tabbable: "first" }));
        expect(harness.nextItem.tabbables[0]).toHaveFocus();
      });

      describe("out of bounds", () => {
        it("handles bounds", () => {
          const loop = false;
          const { result } = renderUseInteractions({
            groups: [{ ...group, loop }],
          });

          // focus last group item
          act(() => harness.nextItem.node.focus());

          const onOutOfBounds = jest.fn();
          const onOutOfBoundsArgs: OutOfBoundsCallbackArgs = {
            first: false,
            last: true,
            loop,
          };

          act(() => result.current.focus({ type: "next", onOutOfBounds }));
          // must stay on the same item
          expect(harness.nextItem.node).toHaveFocus();
          expect(onOutOfBounds).toHaveBeenLastCalledWith(onOutOfBoundsArgs);

          // focus last group item tabbable
          act(() => harness.nextItem.tabbables[1].focus());

          act(() =>
            result.current.focus({
              type: "next",
              tabbable: true,
              onOutOfBounds,
            })
          );
          // must stay on the same item tabbable
          expect(harness.nextItem.tabbables[1]).toHaveFocus();
          expect(onOutOfBounds).toHaveBeenLastCalledWith(onOutOfBoundsArgs);
        });

        it("handles loop", () => {
          const loop = true;
          const { result } = renderUseInteractions({
            groups: [{ ...group, loop }],
          });

          // focus last group item
          act(() => harness.nextItem.node.focus());

          const onOutOfBounds = jest.fn();
          const onOutOfBoundsArgs: OutOfBoundsCallbackArgs = {
            first: false,
            last: true,
            loop,
          };

          act(() => result.current.focus({ type: "next", onOutOfBounds }));
          // move focus to the first group item
          expect(harness.prevItem.node).toHaveFocus();
          expect(onOutOfBounds).toHaveBeenLastCalledWith(onOutOfBoundsArgs);

          // focus last group item tabbable
          act(() => harness.nextItem.tabbables[1].focus());

          act(() =>
            result.current.focus({
              type: "next",
              tabbable: true,
              onOutOfBounds,
            })
          );
          // move focus to the first group item tabbable
          expect(harness.prevItem.tabbables[0]).toHaveFocus();
          expect(onOutOfBounds).toHaveBeenLastCalledWith(onOutOfBoundsArgs);
        });
      });
    });
  });
});
