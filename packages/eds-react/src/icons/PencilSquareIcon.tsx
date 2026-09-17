import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 3.25a.75.75 0 0 1 0 1.5H5.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75V12a.75.75 0 0 1 1.5 0v6.5a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm7.47 3.28-6.995 6.995a1.5 1.5 0 0 1-.522.34L9 15l1.136-2.953a1.5 1.5 0 0 1 .339-.522L17.47 4.53zM20 2a1.414 1.414 0 0 1 2 2l-1.47 1.47-2-2z"
  />
);

export const PencilSquareIcon = createIcon(path, "PencilSquareIcon");

export default PencilSquareIcon;
