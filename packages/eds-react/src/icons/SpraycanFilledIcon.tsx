import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.5 8.25a4 4 0 0 1 4 4v7.5a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-7.5a4 4 0 0 1 4-4zM22 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2m-3-3a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2M10.75 2.25a2 2 0 0 1 2 2v2.5h-5.5v-2.5a2 2 0 0 1 2-2zM16 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
  />
);

export const SpraycanFilledIcon = createIcon(path, "SpraycanFilledIcon");

export default SpraycanFilledIcon;
