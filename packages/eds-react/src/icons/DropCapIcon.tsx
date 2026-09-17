import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M21 18.25a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5zM6.624 4.26a.75.75 0 0 1 .599.539l2.5 9a.75.75 0 0 1-1.445.402l-.681-2.451H4.404l-.681 2.451a.75.75 0 0 1-1.445-.402l2.5-9 .043-.116a.75.75 0 0 1 .68-.433h1zM21 11.25a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1 0-1.5zm-16.18-1h2.36L6 6.002zm16.18-6a.75.75 0 0 1 0 1.5h-9a.75.75 0 0 1 0-1.5z"
  />
);

export const DropCapIcon = createIcon(path, "DropCapIcon");

export default DropCapIcon;
