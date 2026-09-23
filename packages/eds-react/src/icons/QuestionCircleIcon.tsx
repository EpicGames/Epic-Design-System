import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5M12 15a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-8.75a3.25 3.25 0 0 1 .75 6.411V13a.75.75 0 0 1-1.5 0v-1l.004-.077A.75.75 0 0 1 12 11.25a1.75 1.75 0 1 0-1.75-1.75.75.75 0 0 1-1.5 0A3.25 3.25 0 0 1 12 6.25"
  />
);

export const QuestionCircleIcon = createIcon(path, "QuestionCircleIcon");

export default QuestionCircleIcon;
