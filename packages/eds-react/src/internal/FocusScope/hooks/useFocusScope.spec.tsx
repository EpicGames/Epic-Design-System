import React from "react";
import { renderHook, screen } from "@testing-library/react";
import type { OptionsGroup } from "../types";
import { FocusScopeProvider } from "../FocusScopeContext";
import { type UseStateOptionsArg } from "./useState";
import { type UseFocusScopeReturnValue, useFocusScope } from "./useFocusScope";

const FocusScope: React.FC<React.PropsWithChildren> = ({ children }) => {
  const ref = React.useRef<HTMLDivElement>(null);

  return (
    <FocusScopeProvider scopeRef={ref}>
      <div ref={ref}>
        <p data-testid="item">Item</p>
        {children}
      </div>
    </FocusScopeProvider>
  );
};

const renderUseFocusScope = (options: UseStateOptionsArg) =>
  renderHook(
    options => {
      const item = screen.queryByTestId("item");
      const ref = React.useMemo(() => ({ current: item }), [item]);

      return useFocusScope(ref, options);
    },
    {
      wrapper: FocusScope,
      initialProps: options,
    }
  );

describe("<FocusScope />: useFocusScope", () => {
  it("returns focus state and callbacks", () => {
    const groups: OptionsGroup[] = [{ name: "paragraph" }];
    const { result } = renderUseFocusScope({ groups });

    expect(result.current).toEqual<UseFocusScopeReturnValue>({
      index: undefined,
      names: groups.map(({ name }) => name),
      skip: false,
      active: false,
      activeIn: false,
      focused: false,
      focusedIn: false,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      focus: expect.any(Function),
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      focusFirst: expect.any(Function),
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      focusLast: expect.any(Function),
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      focusNext: expect.any(Function),
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      focusPrevious: expect.any(Function),
    });
  });
});
