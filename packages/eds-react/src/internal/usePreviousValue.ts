import { useEffect, useRef } from "react";

export const usePreviousValue: <ValueType>(value: ValueType) => ValueType =
  function usePreviousValue<ValueType>(value: ValueType) {
    const ref = useRef<ValueType>(value);
    useEffect(() => {
      ref.current = value;
    });
    return ref.current;
  };
