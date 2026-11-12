import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-17a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 3.5 4.25zm-17 1.5a.75.75 0 0 0-.75.75v11c0 .414.336.75.75.75h17a.75.75 0 0 0 .75-.75v-11a.75.75 0 0 0-.75-.75zM16 8.5a.75.75 0 0 1 .75.75v3.44l.72-.72a.75.75 0 1 1 1.06 1.06L16 15.56l-2.53-2.53a.75.75 0 1 1 1.06-1.06l.72.72V9.25A.75.75 0 0 1 16 8.5m-5.53.47a.75.75 0 0 1 1.28.53v5a.75.75 0 0 1-1.5 0v-3.19l-1.22 1.22a.75.75 0 0 1-1.06 0l-1.22-1.22v3.19a.75.75 0 0 1-1.5 0v-5a.75.75 0 0 1 1.28-.53l1.97 1.97z"
  />
);

export const LetterMArrowDownRectangleIcon = createIcon(
  path,
  "LetterMArrowDownRectangleIcon"
);

export default LetterMArrowDownRectangleIcon;
