import React from "react";
import { renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { OptionsGroup, CacheItemMap, BaseName } from "../types";
import { FocusScopeContext, FocusScopeProvider } from "../FocusScopeContext";
import { type State, type UseStateReturnValue } from "./useState";
import { useCache } from "./useCache";

const harness = {
  get item() {
    return screen.queryByTestId("item");
  },
  get trigger() {
    return screen.getByTestId("trigger");
  },
};

const FocusScope: React.FC<React.PropsWithChildren> = ({ children }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [unmount, setUnmount] = React.useState(false);

  return (
    <FocusScopeProvider scopeRef={ref}>
      <div ref={ref}>
        {unmount === false && <p data-testid="item">Item</p>}
        {children}
      </div>
      <button
        data-testid="trigger"
        type="button"
        onClick={() => setUnmount(true)}
      >
        Trigger unmount
      </button>
    </FocusScopeProvider>
  );
};

const renderUseCache = (value: UseStateReturnValue) =>
  renderHook(
    value => {
      const item = harness.item;
      const ref = React.useMemo(() => ({ current: item }), [item]);

      useCache(ref, value);

      return React.useContext(FocusScopeContext);
    },
    {
      wrapper: FocusScope,
      initialProps: value,
    }
  );

const getData = (name: BaseName) => {
  const group = { name, loop: true, index: 0 } satisfies OptionsGroup;
  const state: State = {
    active: true,
    activeIn: true,
    skip: false,
    focused: false,
    focusedIn: false,
    index: 0,
    suppressed: true,
    tabbables: [],
    groups: [group],
    names: [name],
  };

  return {
    state,
    getItem: (): CacheItemMap => ({
      [name]: {
        ...group,
        node: harness.item!,
        skip: state.skip,
        suppressed: state.suppressed,
        tabbables: state.tabbables,
      },
    }),
  };
};

describe("<FocusScope />: useCache", () => {
  it("adds, updates, and deletes cache by node based on state", async () => {
    const data = getData("paragraph-1");
    const { result, rerender } = renderUseCache({
      state: data.state,
      setState: jest.fn(),
    });

    const getCache = () => result.current.cacheRef.current.get(harness.item!);

    expect(getCache()).toEqual(data.getItem());

    const newData = getData("paragraph-2");
    rerender({ state: newData.state, setState: jest.fn() });

    // previous data is removed because of clean-up
    expect(getCache()).toEqual(newData.getItem());

    await userEvent.click(harness.trigger);

    expect(getCache()).toBe(undefined);
  });
});
