/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unsafe-function-type */
import React from "react";

const debounce = (func: Function, wait: number) => {
  let timeout: NodeJS.Timeout;
  const executedFunction = (...args: unknown[]) => {
    // the function returned from debounce
    const later = () => {
      clearTimeout(timeout); // clears previous timeout when the function is called
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call
      func(...args); // call the function
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
  executedFunction.cancel = function () {
    clearTimeout(timeout);
  };
  return executedFunction;
};

const useDebounce = (
  callback: Function,
  delay: number = 300,
  deps: React.DependencyList = []
) => {
  // debounce the callback
  const debouncedCallback = React.useCallback(debounce(callback, delay), [
    delay,
    ...deps,
  ]);
  // clean up on unmount or dependency change
  React.useEffect(() => () => debouncedCallback.cancel(), [delay, ...deps]);
  return debouncedCallback;
};

export default useDebounce;
