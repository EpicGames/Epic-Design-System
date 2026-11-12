import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.25 12.25a5 5 0 0 1 4.17 7.757l2.037 2.036a1 1 0 0 1-1.414 1.414l-2.036-2.036a5 5 0 1 1-2.757-9.17m-5-4.25c0 .966.783 1.75 1.75 1.75h5.75v1.498a6.5 6.5 0 0 0-7.187 10.502H6.5a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25h5.75zm5 5.75a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7m-3.5-11.467c.459.077.886.293 1.22.626l4.12 4.121c.334.334.55.761.627 1.22H14a.25.25 0 0 1-.25-.25z"
  />
);

export const FileMagnifierFilledIcon = createIcon(
  path,
  "FileMagnifierFilledIcon"
);

export default FileMagnifierFilledIcon;
