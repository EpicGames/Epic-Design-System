import { renderHook, act } from "@testing-library/react";
import * as React from "react";
import { useControlled, type UseControlledProps } from "./useControlled";

describe("useControlled", () => {
  describe("uncontrolled mode", () => {
    it("returns defaultValue as initial value", () => {
      const { result } = renderHook(() =>
        useControlled({
          defaultValue: 42,
          componentName: "Test",
          stateVariableName: "value",
        })
      );
      expect(result.current[0]).toBe(42);
    });

    it("returns undefined when no defaultValue is provided", () => {
      const { result } = renderHook(() =>
        useControlled({
          componentName: "Test",
          stateVariableName: "value",
        })
      );
      expect(result.current[0]).toBeUndefined();
    });

    it("updates internal state via setter", () => {
      const { result } = renderHook(() =>
        useControlled({
          defaultValue: 0,
          componentName: "Test",
          stateVariableName: "value",
        })
      );
      act(() => {
        result.current[1](5);
      });
      expect(result.current[0]).toBe(5);
    });

    it("calls onChange when setter is invoked without event", () => {
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        useControlled({
          defaultValue: 0,
          onChange,
          componentName: "Test",
          stateVariableName: "value",
        })
      );
      act(() => {
        result.current[1](10);
      });
      expect(onChange).toHaveBeenCalledWith(10);
    });

    it("calls onChange with event when setter is invoked with event", () => {
      const onChange = jest.fn();
      const mockEvent = {} as React.MouseEvent;
      const { result } = renderHook(() =>
        useControlled<number, number, React.MouseEvent>({
          defaultValue: 0,
          onChange,
          componentName: "Test",
          stateVariableName: "value",
        })
      );
      act(() => {
        result.current[1](10, mockEvent);
      });
      expect(onChange).toHaveBeenCalledWith(10, mockEvent);
    });
  });

  describe("controlled mode", () => {
    it("returns the controlled value", () => {
      const { result } = renderHook(() =>
        useControlled({
          value: 42,
          componentName: "Test",
          stateVariableName: "value",
        })
      );
      expect(result.current[0]).toBe(42);
    });

    it("does not update internal state in controlled mode", () => {
      const { result } = renderHook(() =>
        useControlled({
          value: 42,
          componentName: "Test",
          stateVariableName: "value",
        })
      );
      act(() => {
        result.current[1](99);
      });
      // Still returns the controlled value
      expect(result.current[0]).toBe(42);
    });

    it("calls onChange in controlled mode", () => {
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        useControlled({
          value: 42,
          onChange,
          componentName: "Test",
          stateVariableName: "value",
        })
      );
      act(() => {
        result.current[1](99);
      });
      expect(onChange).toHaveBeenCalledWith(99);
    });
  });

  describe("development warnings", () => {
    // Use jest.spyOn so the mock is tracked by Jest and can be cleaned up by
    // jest.restoreAllMocks(), direct console.error = jest.fn() bypasses that.
    let consoleErrorSpy: jest.SpyInstance;

    beforeEach(() => {
      consoleErrorSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => undefined);
    });

    afterEach(() => {
      consoleErrorSpy.mockRestore();
    });

    it("warns when both defaultValue and value are provided", () => {
      renderHook(() =>
        useControlled({
          value: 42,
          defaultValue: 10,
          componentName: "TestComp",
          stateVariableName: "value",
        })
      );
      expect(console.error).toHaveBeenCalledWith(
        expect.stringContaining(
          "TestComp: a controlled component ignores `defaultValue`."
        )
      );
    });

    it("warns when switching from uncontrolled to controlled", () => {
      const { rerender } = renderHook(
        ({ value }: { value?: number }) =>
          useControlled({
            value,
            componentName: "TestComp",
            stateVariableName: "testVar",
          }),
        { initialProps: { value: undefined } }
      );
      rerender({ value: 42 });
      expect(console.error).toHaveBeenCalledWith(
        expect.stringContaining(
          "the testVar state was uncontrolled on the first render and is controlled now"
        )
      );
    });

    it("warns when switching from controlled to uncontrolled", () => {
      const { rerender } = renderHook(
        ({ value }: { value?: number }) =>
          useControlled({
            value,
            componentName: "TestComp",
            stateVariableName: "testVar",
          }),
        { initialProps: { value: 42 } }
      );
      rerender({ value: undefined });
      expect(console.error).toHaveBeenCalledWith(
        expect.stringContaining(
          "the testVar state was controlled on the first render and is uncontrolled now"
        )
      );
    });

    it("warns when defaultValue changes in uncontrolled mode", () => {
      const { rerender } = renderHook(
        ({ defaultValue }: { defaultValue?: number }) =>
          useControlled({
            defaultValue,
            componentName: "TestComp",
            stateVariableName: "testVar",
          }),
        { initialProps: { defaultValue: 10 } }
      );
      rerender({ defaultValue: 20 });
      expect(console.error).toHaveBeenCalledWith(
        expect.stringContaining(
          "the default testVar changed after the first render"
        )
      );
    });
  });
});

describe("useControlled contract", () => {
  type Props = Partial<UseControlledProps<unknown, unknown, object>>;
  let consoleError: jest.SpyInstance;

  beforeEach(() => {
    consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
  });

  afterEach(() => {
    consoleError.mockRestore();
  });

  function setup(initialProps: Props, hook = useControlled) {
    let renders = 0;
    const view = renderHook(
      (props: Props) => {
        renders++;
        return hook({
          componentName: "Test",
          stateVariableName: "value",
          ...props,
        });
      },
      { initialProps }
    );
    return { ...view, renders: () => renders };
  }

  it("stays uncontrolled when a value arrives after the first render", () => {
    const { result, rerender } = setup({ defaultValue: 1 });
    rerender({ defaultValue: 1, value: 5 });
    expect(result.current[0]).toBe(1);
    act(() => result.current[1](2));
    expect(result.current[0]).toBe(2);
  });

  it("stays controlled when the value is removed after the first render", () => {
    const { result, rerender } = setup({ value: 1 });
    rerender({ defaultValue: 7 });
    expect(result.current[0]).toBeUndefined();
    act(() => result.current[1](2));
    expect(result.current[0]).toBeUndefined();
  });

  it("treats null as a controlled value", () => {
    const { result } = setup({ value: null, defaultValue: 7 });
    act(() => result.current[1](2));
    expect(result.current[0]).toBeNull();
  });

  it("calls onChange before storing the value, with the event only when one is given", () => {
    const event = {};
    const seen: unknown[] = [];
    const onChange = jest.fn(() => {
      seen.push(result.current[0]);
    });
    const { result } = setup({ defaultValue: 0, onChange });
    act(() => result.current[1](1));
    act(() => result.current[1](2, event));
    act(() => result.current[1](3, undefined));
    expect(onChange.mock.calls).toEqual([[1], [2, event], [3]]);
    expect(seen).toEqual([0, 1, 2]);
    expect(result.current[0]).toBe(3);
  });

  it("keeps the state when onChange throws", () => {
    const onChange = () => {
      throw new Error("rejected");
    };
    const { result } = setup({ defaultValue: 0, onChange });
    expect(() => act(() => result.current[1](1))).toThrow("rejected");
    expect(result.current[0]).toBe(0);
  });

  it("does not render again after a controlled change", () => {
    const { result, renders } = setup({ value: 1, onChange: jest.fn() });
    act(() => result.current[1](2));
    expect(renders()).toBe(1);
  });

  it("returns a new setter only when onChange is a new function", () => {
    const onChange = jest.fn();
    const { result, rerender } = setup({ defaultValue: 0, onChange });
    const first = result.current[1];
    act(() => first(1));
    rerender({ defaultValue: 0, onChange });
    expect(result.current[1]).toBe(first);
    rerender({ defaultValue: 0, onChange: jest.fn() });
    expect(result.current[1]).not.toBe(first);
  });

  it("warns once per cause, not once per render", () => {
    const { rerender } = setup({ value: 1, defaultValue: 2 });
    rerender({ value: 1, defaultValue: 2 });
    expect(consoleError).toHaveBeenCalledTimes(1);

    rerender({ defaultValue: 2 });
    rerender({ defaultValue: 2 });
    expect(consoleError).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["a rebuilt equal array", () => ["a"]],
    ["NaN", () => NaN],
  ])("is silent while the default stays %s", (_name, make) => {
    const { result, rerender } = setup({ defaultValue: make() });
    rerender({ defaultValue: make() });
    act(() => result.current[1](make()));
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("warns once when a default that is rebuilt on every render changes", () => {
    const { rerender } = setup({ defaultValue: ["a"] });
    rerender({ defaultValue: ["b"] });
    rerender({ defaultValue: ["b"] });
    expect(consoleError).toHaveBeenCalledTimes(1);
  });

  it("neither throws nor warns for a default that cannot be serialised", () => {
    const circular = () => {
      const loop: { self?: unknown } = {};
      loop.self = loop;
      return loop;
    };
    const { rerender } = setup({ defaultValue: circular() });
    for (const next of [circular(), BigInt(1), BigInt(2)]) {
      rerender({ defaultValue: next });
    }
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("warns about nothing in a production build", () => {
    const env = process.env.NODE_ENV;
    let production = useControlled;
    process.env.NODE_ENV = "production";
    try {
      jest.isolateModules(() => {
        // The isolated copy must share the React instance that renders it.
        jest.doMock("react", () => React);
        production = jest.requireActual<{
          useControlled: typeof useControlled;
        }>("./useControlled").useControlled;
      });
    } finally {
      process.env.NODE_ENV = env;
      jest.dontMock("react");
    }
    expect(production).not.toBe(useControlled);

    const { result, rerender } = setup(
      { value: 1, defaultValue: 2 },
      production
    );
    rerender({ defaultValue: 3 });
    expect(result.current[0]).toBeUndefined();
    expect(consoleError).not.toHaveBeenCalled();
  });
});
