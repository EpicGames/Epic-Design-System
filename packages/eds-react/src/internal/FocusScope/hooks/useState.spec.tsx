import React from "react";
import { renderHook, act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { OptionsGroup, Options } from "../types";
import { FOCUS_SCOPE_IGNORE_ATTRIBUTE } from "../consts";
import { getTabbables } from "../utils/getTabbables";
import { FocusScopeProvider } from "../FocusScopeContext";
import {
  type State,
  type UseStateOptionsArg,
  type UseStateReturnValue,
  useState,
} from "./useState";

const harness = {
  get scope() {
    return screen.getByTestId("scope");
  },
  get item() {
    return screen.queryByTestId("item");
  },
  get trigger() {
    return screen.getByTestId("trigger");
  },
};

const groups: OptionsGroup[] = [{ name: "paragraph" }];

const FocusScope: React.FC<React.PropsWithChildren> = ({ children }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [mutation, setMutation] = React.useState(false);

  return (
    <FocusScopeProvider scopeRef={ref}>
      <div ref={ref} data-testid="scope">
        <p data-testid="item">
          Item
          <button type="button">Tabbable item</button>
          {mutation && <button type="button">Tabbable item</button>}
        </p>
        {children}
      </div>
      <button
        data-testid="trigger"
        type="button"
        onClick={() => setMutation(true)}
      >
        Trigger mutation
      </button>
    </FocusScopeProvider>
  );
};

const renderUseState = (options: UseStateOptionsArg) =>
  renderHook(
    options => {
      const item = harness.item;
      const ref = React.useMemo(() => ({ current: item }), [item]);

      return useState(ref, options);
    },
    {
      wrapper: FocusScope,
      initialProps: options,
    }
  );

describe("<FocusScope />: useState", () => {
  it("returns initial state", () => {
    const { result } = renderUseState({ groups });

    expect(result.current).toEqual<UseStateReturnValue>({
      state: {
        skip: false,
        active: false,
        activeIn: false,
        suppressed: false,
        focused: false,
        focusedIn: false,
        click: false,
        groups,
        names: groups.map(({ name }) => name),
        tabbables: getTabbables(harness.item!, harness.scope),
        index: undefined,
      },
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      setState: expect.any(Function),
    });
  });

  it("updates state on controlled options change", () => {
    const state = {
      skip: false,
      index: 0,
      suppressed: false,
      click: false,
      groups,
    } satisfies Partial<State>;
    const options: Options = {
      ...state,
      ignore: false,
    };
    const { result, rerender } = renderUseState(options);

    expect(result.current.state).toMatchObject(state);
    expect(harness.item).not.toHaveAttribute(FOCUS_SCOPE_IGNORE_ATTRIBUTE);

    const newState = {
      skip: true,
      index: 1,
      suppressed: true,
      click: true,
      groups: [{ name: "newParagraph" }],
    } satisfies Partial<State>;
    const newOptions: Options = {
      ...newState,
      ignore: true,
    };
    rerender(newOptions);

    expect(result.current.state).toMatchObject(newState);
    expect(harness.item).toHaveAttribute(FOCUS_SCOPE_IGNORE_ATTRIBUTE);
  });

  it("not updates state on uncontrolled options change", () => {
    const { result, rerender } = renderUseState({
      initialActive: true,
      groups,
    });

    expect(result.current.state).toMatchObject({
      active: true,
      activeIn: true,
    });

    rerender({ initialActive: false, groups });

    expect(result.current.state).toMatchObject({
      active: true,
      activeIn: true,
    });
  });

  it("takes options as callback", () => {
    const { result } = renderUseState(node => {
      expect(harness.item).toBe(node);
      return { groups };
    });

    expect(result.current.state).toMatchObject({ groups });
  });

  it("updates state with `setState`", () => {
    const { result } = renderUseState({ groups });

    act(() => result.current.setState(state => ({ ...state, skip: true })));

    expect(result.current.state).toMatchObject({ skip: true });
  });

  it("updates state when DOM mutation happens", async () => {
    const { result } = renderUseState({ groups });

    expect(result.current.state.tabbables).toHaveLength(1);

    await userEvent.click(harness.trigger);

    expect(result.current.state.tabbables).toHaveLength(2);
  });
});
