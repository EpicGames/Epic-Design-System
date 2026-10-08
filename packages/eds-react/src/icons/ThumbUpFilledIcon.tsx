import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M3 9.25a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-1.5 0v-9A.75.75 0 0 1 3 9.25m10.51-8a1.655 1.655 0 0 1 1.527 2.295L12.75 9h5.145c1.547 0 2.322 0 2.82.325a2 2 0 0 1 .858 1.235c.131.58-.139 1.306-.679 2.756l-1.619 4.35c-.28.75-.419 1.127-.662 1.403a2 2 0 0 1-.79.55c-.344.131-.745.131-1.547.131H8.45c-1.12 0-1.68 0-2.108-.218a2 2 0 0 1-.874-.874c-.218-.428-.218-.988-.218-2.108v-5.366c0-.438 0-.658.045-.867a2 2 0 0 1 .196-.529c.102-.188.244-.354.53-.686l6.234-7.274a1.66 1.66 0 0 1 1.256-.578"
  />
);

export const ThumbUpFilledIcon = createIcon(path, "ThumbUpFilledIcon");

export default ThumbUpFilledIcon;
