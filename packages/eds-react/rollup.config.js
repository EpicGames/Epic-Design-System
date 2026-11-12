import { babel } from "@rollup/plugin-babel";
import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import { vanillaExtractPlugin } from "@vanilla-extract/rollup-plugin";
import { preserveDirectives } from "rollup-plugin-preserve-directives";
import fixCssImports from "rollup-plugin-fix-css-imports";
import themeVars from "rollup-plugin-theme-vars";
import componentClasses from "rollup-plugin-component-classes";
import {
  BASE_TS_EXCLUDE,
  baseOutput,
  baseExternal,
  buildInput,
  getVersionPrefix,
  suppressUseClientWarning,
} from "../../tools/rollup-config-base.js";

const versionPrefix = getVersionPrefix("eds");

export default {
  input: buildInput(["src/internal/BaseField/utils/getSubgridStory.tsx"]),
  output: baseOutput,
  plugins: [
    preserveDirectives(),
    resolve({ extensions: [".js", ".ts", ".tsx"] }),
    vanillaExtractPlugin({
      identifiers: ({ hash }) => `eds_${versionPrefix}_${hash}`,
    }),
    typescript({
      tsconfig: "./tsconfig.json",
      exclude: [
        ...BASE_TS_EXCLUDE,
        "src/internal/BaseField/utils/getSubgridStory.tsx",
      ],
      noEmitOnError: true,
      sourceMap: false,
      declarationMap: true,
      composite: false,
    }),
    babel({
      // "bundled" — the React Compiler only emits `_c()` imports from
      // `react-compiler-runtime`, not standard Babel helpers, so "runtime" is unnecessary.
      babelHelpers: "bundled",
      extensions: [".js", ".ts", ".tsx"],
      exclude: [/node_modules/, /\.css\.ts$/],
      plugins: [["babel-plugin-react-compiler", { target: "18" }]],
    }),
    themeVars(),
    componentClasses([
      {
        inputFileName: "Button/buttonClasses.styles.js",
        variableName: "buttonClasses",
        outputScssFileName: "button-classes/button-classes.scss",
      },
      {
        inputFileName: "theme/themeClasses.styles.js",
        variableName: "themeClasses",
        outputScssFileName: "theme-classes/theme-classes.scss",
      },
    ]),
    fixCssImports(),
  ],
  onwarn: suppressUseClientWarning,
  external: baseExternal,
};
