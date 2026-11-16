import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zM3.75 17.5c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-6.75H3.75zM4.5 5.75a.75.75 0 0 0-.75.75v2.75h1.325l2.1-3.5zm2.325 3.5h3.25l2.1-3.5h-3.25zm5 0h3.25l2.1-3.5h-3.25zm5 0h3.425V6.5a.75.75 0 0 0-.75-.75h-.575z"
  />
);

export const ClapperIcon = createIcon(path, "ClapperIcon");

export default ClapperIcon;
