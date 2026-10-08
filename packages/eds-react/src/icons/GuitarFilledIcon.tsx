import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M22.63 2.262a.75.75 0 0 1 .175 1.424L18.43 5.629l-3.895 3.895c.457.656.537 1.518.184 2.257L9.677 22.323a.75.75 0 0 1-1.42-.217l-.931-6.52-6.532-1.865a.75.75 0 0 1-.068-1.42L11.313 8.16a2.25 2.25 0 0 1 2.17.296L17.25 4.69V3a.75.75 0 0 1 .75-.75h4.5zm-12.6 9.708a.75.75 0 0 0-1.06 1.06l1 1a.75.75 0 0 0 1.06-1.06z"
  />
);

export const GuitarFilledIcon = createIcon(path, "GuitarFilledIcon");

export default GuitarFilledIcon;
