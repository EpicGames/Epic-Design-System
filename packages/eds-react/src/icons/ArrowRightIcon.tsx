import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.47 6.47a.75.75 0 0 1 1.06 0L21.06 12l-5.53 5.53a.75.75 0 1 1-1.06-1.06l3.72-3.72H4a.75.75 0 0 1 0-1.5h14.19l-3.72-3.72a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowRightIcon = createIcon(path, "ArrowRightIcon");

export default ArrowRightIcon;
