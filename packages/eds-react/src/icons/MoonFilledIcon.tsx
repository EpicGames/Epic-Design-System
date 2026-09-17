import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.917 3.422c.387-.185.777.211.663.625a9.25 9.25 0 0 0 11.373 11.372c.413-.114.809.276.624.663a9.5 9.5 0 1 1-12.66-12.66"
  />
);

export const MoonFilledIcon = createIcon(path, "MoonFilledIcon");

export default MoonFilledIcon;
