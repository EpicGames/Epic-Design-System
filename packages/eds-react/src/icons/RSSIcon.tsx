import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M4.5 17.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4M3 10c6.075 0 11 4.925 11 11h-3a8 8 0 0 0-8-8zm0-7c9.941 0 18 8.059 18 18h-3c0-8.284-6.716-15-15-15z"
  />
);

export const RSSIcon = createIcon(path, "RSSIcon");

export default RSSIcon;
