import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M3.213 14.227a2.341 2.341 0 0 1 3.31 3.31L4.812 19.25H7a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1-.531-1.28l2.993-2.993a.841.841 0 0 0-1.19-1.19l-.742.743a.75.75 0 0 1-1.061-1.06zM21 18.25a.75.75 0 0 1 0 1.5H11a.75.75 0 0 1 0-1.5zm0-7a.75.75 0 0 1 0 1.5H11a.75.75 0 0 1 0-1.5zM5.077 3.254A.75.75 0 0 1 5.75 4v5.25H7a.75.75 0 1 1 0 1.5H3a.75.75 0 0 1 0-1.5h1.25v-4.5H3.5a.75.75 0 0 1 0-1.5H5zM21 4.25a.75.75 0 0 1 0 1.5H11a.75.75 0 0 1 0-1.5z"
  />
);

export const NumberedListIcon = createIcon(path, "NumberedListIcon");

export default NumberedListIcon;
