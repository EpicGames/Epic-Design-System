import { recipe } from "@vanilla-extract/recipes";
import { createVar } from "@vanilla-extract/css";

export const stackGapVar = createVar();
export const stackRowGapVar = createVar();
export const stackColumnGapVar = createVar();

export const stackClasses = recipe({
  variants: {
    gap: {
      true: {
        gap: stackGapVar,
      },
    },
    rowGap: {
      true: {
        rowGap: stackRowGapVar,
      },
    },
    columnGap: {
      true: {
        columnGap: stackColumnGapVar,
      },
    },
  },
});
