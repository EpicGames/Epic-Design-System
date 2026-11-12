import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM4.75 18.5c0 .414.336.75.75.75h1.75v-2.5h-2.5zm4 .75h6.5v-6.5h-6.5zm8 0h1.75a.75.75 0 0 0 .75-.75v-1.75h-2.5zm-12-4h2.5v-2.5h-2.5zm12 0h2.5v-2.5h-2.5zm-12-4h2.5v-2.5h-2.5zm4 0h6.5v-6.5h-6.5zm8 0h2.5v-2.5h-2.5zM5.5 4.75a.75.75 0 0 0-.75.75v1.75h2.5v-2.5zm11.25 2.5h2.5V5.5a.75.75 0 0 0-.75-.75h-1.75z"
  />
);

export const FilmIcon = createIcon(path, "FilmIcon");

export default FilmIcon;
