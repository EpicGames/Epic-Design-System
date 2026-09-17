import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.409 3.53a2.25 2.25 0 0 1 3.182 0l3.878 3.88a2.25 2.25 0 0 1 0 3.181l-8.659 8.66H21a.75.75 0 0 1 0 1.5H5.62a2.25 2.25 0 0 1-1.59-.66l-1.5-1.5a2.25 2.25 0 0 1 0-3.182zM3.59 16.47a.75.75 0 0 0 0 1.06l1.5 1.5c.14.14.331.22.53.22h5.068l3.75-3.75-4.94-4.94z"
  />
);

export const EraserFilledIcon = createIcon(path, "EraserFilledIcon");

export default EraserFilledIcon;
