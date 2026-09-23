import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m5.75 9.703-1.455.39a.75.75 0 0 0-.53.919l2.329 8.693a.75.75 0 0 0 .919.53l7.41-1.985h3.066a2.24 2.24 0 0 1-1.395 1.105L7.4 21.685a2.25 2.25 0 0 1-2.754-1.591L2.316 11.4a2.25 2.25 0 0 1 1.591-2.755L5.75 8.15zM18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 9.5 3.25zm-9.75 9.06v2.19c0 .414.336.75.75.75h8.69L12 9.06zm.75-7.56a.75.75 0 0 0-.75.75v4.69l2.72-2.72.114-.094a.75.75 0 0 1 .946.094l6.72 6.72V5.5a.75.75 0 0 0-.75-.75zm7 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5"
  />
);

export const ImagesStackedIcon = createIcon(path, "ImagesStackedIcon");

export default ImagesStackedIcon;
