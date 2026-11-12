import type { JestConfigWithTsJest } from "ts-jest";
import baseConfig from "./jest.config.ts";

const jestConfig: JestConfigWithTsJest = {
  ...baseConfig,
  displayName: {
    color: "blue",
    name: "types",
  },
  runner: "jest-runner-tsd",
  testMatch: ["**/__tests__/typetest.ts", "**/__tests__/*.typetest.ts?(x)"],
  testPathIgnorePatterns: ["/node_modules/"],
};
export default jestConfig;
