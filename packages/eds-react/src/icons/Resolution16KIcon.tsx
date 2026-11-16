import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.31 4.704a.751.751 0 0 1 1.38.592L17.815 12l2.874 6.704a.751.751 0 0 1-1.378.592L16.75 13.32V19a.75.75 0 0 1-1.5 0V5a.75.75 0 0 1 1.5 0v5.679zM4 4.25a.75.75 0 0 1 .75.75v14a.75.75 0 0 1-1.5 0V5A.75.75 0 0 1 4 4.25m7.5 0a.75.75 0 0 1 0 1.5H10c-.69 0-1.25.56-1.25 1.25v3.553a2.75 2.75 0 0 1 4 2.447v4a2.75 2.75 0 1 1-5.5 0V7A2.75 2.75 0 0 1 10 4.25zm-1.5 7.5c-.69 0-1.25.56-1.25 1.25v4a1.25 1.25 0 1 0 2.5 0v-4c0-.69-.56-1.25-1.25-1.25"
  />
);

export const Resolution16KIcon = createIcon(path, "Resolution16KIcon");

export default Resolution16KIcon;
