import type { DimensionTokens } from "../theme/themeVars.css";
import type { Color } from "./iconConstruction";

export type IconOwnProps = {
  /**
   * Size.
   * @default 24
   */
  size?: DimensionTokens;
  /**
   * Color.
   * @default "inherit"
   */
  color?: Color;
};
