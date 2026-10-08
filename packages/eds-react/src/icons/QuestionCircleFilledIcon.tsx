import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 12.625a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25m0-8.625A3.25 3.25 0 0 0 8.75 9.5a.75.75 0 0 0 1.5 0A1.75 1.75 0 1 1 12 11.25a.75.75 0 0 0-.746.673L11.25 12v1a.75.75 0 0 0 1.5 0v-.339A3.25 3.25 0 0 0 12 6.25"
  />
);

export const QuestionCircleFilledIcon = createIcon(
  path,
  "QuestionCircleFilledIcon"
);

export default QuestionCircleFilledIcon;
