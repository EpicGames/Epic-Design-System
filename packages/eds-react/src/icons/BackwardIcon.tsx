import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.313 4.39c.982-.786 2.437-.087 2.437 1.17v12.88c0 1.257-1.455 1.956-2.437 1.17l-7.563-6.05v4.88c0 1.257-1.455 1.956-2.437 1.17l-8.05-6.44a1.5 1.5 0 0 1 0-2.341l8.05-6.44c.982-.785 2.437-.086 2.437 1.171v4.88zM2.2 12l8.05 6.44V5.56zm10 0 8.05 6.44V5.56z"
  />
);

export const BackwardIcon = createIcon(path, "BackwardIcon");

export default BackwardIcon;
