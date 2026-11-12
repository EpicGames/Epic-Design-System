import * as path from "path";
import type { JestConfigWithTsJest } from "ts-jest";

const tsconfigTestPath = path.resolve(
  import.meta.dirname,
  "tsconfig.test.json"
);

const jestConfig: JestConfigWithTsJest = {
  roots: ["<rootDir>"],
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: tsconfigTestPath,
        useESM: true,
        isolatedModules: true,
      },
    ],
  },
  moduleNameMapper: {
    "^@epicgames/eds-react(.*)$": "<rootDir>/../../packages/eds-react/src$1",
    "^@epicgames/eds-tokens/primitive-tokens-metadata.json$":
      "<rootDir>/../../packages/eds-tokens/dist/primitive-tokens-metadata.json",
    "^@epicgames/eds-tokens/semantic-tokens-metadata.json$":
      "<rootDir>/../../packages/eds-tokens/dist/semantic-tokens-metadata.json",
  },
  extensionsToTreatAsEsm: [".ts", ".tsx"],
  testEnvironment: "jsdom",
  modulePathIgnorePatterns: ["<rootDir>/dist/"],
};
export default jestConfig;
