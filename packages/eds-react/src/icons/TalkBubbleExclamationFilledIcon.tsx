import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 3.25c5.3 0 9.75 3.837 9.75 8.75S17.3 20.75 12 20.75c-1.23 0-2.407-.207-3.493-.581l-4.121 2.475a.75.75 0 0 1-1.126-.767l.8-4.797C2.926 15.655 2.25 13.902 2.25 12c0-4.913 4.45-8.75 9.75-8.75m-.001 11.25A1 1 0 1 0 12 16.501a1 1 0 0 0 0-2.001m0-7c-.66 0-1.17.584-1.081 1.238l.514 3.767a.574.574 0 0 0 1.135 0l.513-3.767A1.09 1.09 0 0 0 12 7.5"
  />
);

export const TalkBubbleExclamationFilledIcon = createIcon(
  path,
  "TalkBubbleExclamationFilledIcon"
);

export default TalkBubbleExclamationFilledIcon;
