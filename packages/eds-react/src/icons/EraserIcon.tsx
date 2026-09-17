import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.409 3.53a2.25 2.25 0 0 1 3.181 0l3.88 3.879a2.25 2.25 0 0 1 0 3.182l-8.66 8.659H21a.75.75 0 0 1 0 1.5H5.62a2.25 2.25 0 0 1-1.59-.66l-1.5-1.5a2.25 2.25 0 0 1 0-3.181zM3.59 16.47a.75.75 0 0 0 0 1.06l1.5 1.5c.14.14.332.22.53.22h5.07L14.94 15 10 10.06zM16.53 4.59a.75.75 0 0 0-1.06 0L11.06 9 16 13.94l4.409-4.41a.75.75 0 0 0 0-1.06z"
  />
);

export const EraserIcon = createIcon(path, "EraserIcon");

export default EraserIcon;
