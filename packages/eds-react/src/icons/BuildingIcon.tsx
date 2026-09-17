import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M21 20.25a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5zm-16.25-3h2.5v-7h1.5v7h2.5v-7h1.5v7h2.5v-7h1.5v7h2.5v-7h1.5V18a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75v-7.75h1.5zm6.932-15.929a.75.75 0 0 1 .734.055l9 6A.75.75 0 0 1 21 8.75H3a.75.75 0 0 1-.416-1.374l9-6zM5.477 7.25h13.046L12 2.901z"
  />
);

export const BuildingIcon = createIcon(path, "BuildingIcon");

export default BuildingIcon;
