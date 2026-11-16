import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13.379 2.25a2.25 2.25 0 0 1 1.59.66l4.122 4.12c.422.422.659.994.659 1.591V19.5a2.25 2.25 0 0 1-2.25 2.25h-11a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25zM6.5 3.75a.75.75 0 0 0-.75.75v15c0 .414.336.75.75.75h11a.75.75 0 0 0 .75-.75V9.75H14A1.75 1.75 0 0 1 12.25 8V3.75zm6.5 12.5a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1 0-1.5zm2-3a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1 0-1.5zM13.75 8c0 .138.112.25.25.25h4.148a.8.8 0 0 0-.118-.16l-4.12-4.12a.8.8 0 0 0-.16-.118z"
  />
);

export const FileLinesIcon = createIcon(path, "FileLinesIcon");

export default FileLinesIcon;
