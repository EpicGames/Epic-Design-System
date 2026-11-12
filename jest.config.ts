import type { JestConfigWithTsJest } from "ts-jest";

import baseConfig from "./jest.base.config.ts";

const jestConfig: JestConfigWithTsJest = {
  ...baseConfig,
  projects: ["<rootDir>/packages/*/jest.config.ts"],
};
export default jestConfig;
