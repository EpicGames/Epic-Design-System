import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.25 6.309a2.25 2.25 0 0 1 3.164-2.057L12 7.179l6.586-2.927a2.25 2.25 0 0 1 3.164 2.057V17.69a2.25 2.25 0 0 1-3.164 2.057L12 16.82l-6.586 2.928a2.25 2.25 0 0 1-3.164-2.057zm1.5 11.382a.75.75 0 0 0 1.055.686l5.347-2.378-6.402-2.845zM13.847 16l5.348 2.378a.75.75 0 0 0 1.055-.686v-4.537zm-9-3.999L12 15.179 19.152 12 12 8.82zm-.042-6.377a.75.75 0 0 0-1.055.686v4.537L10.152 8zm15.445.686a.75.75 0 0 0-1.055-.686L13.847 8l6.403 2.846z"
  />
);

export const CombinedGeometricShapesIcon = createIcon(
  path,
  "CombinedGeometricShapesIcon"
);

export default CombinedGeometricShapesIcon;
