import "@testing-library/jest-dom";
import axe from "jest-axe";
import ResizeObserver from "resize-observer-polyfill";

global.ResizeObserver = ResizeObserver;

expect.extend(axe.toHaveNoViolations);
