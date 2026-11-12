import { renderHook, act } from "@testing-library/react";
import { useControlled } from "./useControlled";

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
    // jest.restoreAllMocks() — direct console.error = jest.fn() bypasses that.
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
          "TestComp: `defaultValue` prop is ignored in controlled mode."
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
        expect.stringContaining("Changed the uncontrolled testVar state")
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
        expect.stringContaining("Changed the controlled testVar state")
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
          "Changed the default testVar state of an uncontrolled component"
        )
      );
    });
  });
});
