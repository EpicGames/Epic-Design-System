import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.25 12.25a5 5 0 0 1 4.17 7.757l2.037 2.036a1 1 0 0 1-1.414 1.414l-2.036-2.036a5 5 0 1 1-2.757-9.17m-3.871-10a2.25 2.25 0 0 1 1.59.66l4.122 4.12c.422.422.659.994.659 1.591v2.627a6.5 6.5 0 0 0-1.5-.422V9.75H14A1.75 1.75 0 0 1 12.25 8V3.75H6.5a.75.75 0 0 0-.75.75v15c0 .414.336.75.75.75h4.983a6.5 6.5 0 0 0 1.08 1.5H6.5a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25zm3.87 11.5a3.5 3.5 0 1 0 .001 7 3.5 3.5 0 0 0 0-7M13.75 8c0 .138.113.25.25.25h4.148a.8.8 0 0 0-.117-.16l-4.12-4.12a.8.8 0 0 0-.16-.118z"
  />
);

export const FileMagnifierIcon = createIcon(path, "FileMagnifierIcon");

export default FileMagnifierIcon;
