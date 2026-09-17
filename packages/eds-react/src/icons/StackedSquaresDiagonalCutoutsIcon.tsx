import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.5 2.25a2.25 2.25 0 0 1 2.25 2.25v1.75h1.75a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-11a2.25 2.25 0 0 1-2.25-2.25v-1.75H4.5a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 2.25zm2.25 13.25a2.25 2.25 0 0 1-2.25 2.25H7.75v1.75c0 .414.336.75.75.75h11a.75.75 0 0 0 .75-.75v-11a.75.75 0 0 0-.75-.75h-1.75zm-10 .75h1.56l-1.56-1.56zm0-3.44 3.44 3.44h2.12l-5.56-5.56zm.75-5.06a.75.75 0 0 0-.75.75v.31l7.44 7.44h.31a.75.75 0 0 0 .75-.75v-.31L8.81 7.75zm7.75 5.56v-2.12l-3.44-3.44h-2.12zm0-4V7.75h-1.56z"
  />
);

export const StackedSquaresDiagonalCutoutsIcon = createIcon(
  path,
  "StackedSquaresDiagonalCutoutsIcon"
);

export default StackedSquaresDiagonalCutoutsIcon;
