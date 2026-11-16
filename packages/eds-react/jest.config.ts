import type { JestConfigWithTsJest } from "ts-jest";
import baseConfig from "../../jest.base.config.ts";

const jestConfig: JestConfigWithTsJest = {
  ...baseConfig,
  setupFilesAfterEnv: ["<rootDir>/setupTests.ts"],
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
    usePrefersReducedMotion:
      "<rootDir>/src/__mocks__/usePrefersReducedMotion.ts",
    // `react-syntax-highlighter` v16+ pulls in `refractor` v5, which ships
    // ESM-only and breaks jest's CJS resolver. Tests don't need the real
    // tokenizer, so swap in a lightweight render-only stub.
    "^react-syntax-highlighter$":
      "<rootDir>/src/__mocks__/react-syntax-highlighter.tsx",
    ...baseConfig.moduleNameMapper,
  },
  transform: {
    "\\.css\\.ts$": [
      "@vanilla-extract/jest-transform",
      {
        esbuildOptions: {
          external: ["@epicgames/eds-tokens/*"],
        },
      },
    ],
    ...baseConfig.transform,
  },
  testPathIgnorePatterns: ["/node_modules/", "typetest"],
};
export default jestConfig;
