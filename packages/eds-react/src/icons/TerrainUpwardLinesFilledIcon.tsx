import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.68 12.267a.5.5 0 0 1 .64 0L15 14.5l2.676-2.23a.5.5 0 0 1 .645.005l2.656 2.276a1.5 1.5 0 0 1 .523 1.139v1.56a2.25 2.25 0 0 1-2.25 2.25H4.75a2.25 2.25 0 0 1-2.25-2.25v-1.56a1.5 1.5 0 0 1 .523-1.14l2.656-2.275a.5.5 0 0 1 .645-.005L9 14.5zM5.263 4.788a.75.75 0 0 1 .949.475l1.5 4.5a.75.75 0 0 1-1.424.474l-1.5-4.5a.75.75 0 0 1 .475-.949m12.525.475a.75.75 0 0 1 1.424.474l-1.5 4.5a.75.75 0 0 1-1.424-.474zM12 3.25a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0V4a.75.75 0 0 1 .75-.75"
  />
);

export const TerrainUpwardLinesFilledIcon = createIcon(
  path,
  "TerrainUpwardLinesFilledIcon"
);

export default TerrainUpwardLinesFilledIcon;
