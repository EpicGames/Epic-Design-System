import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 3.25c.755 0 1.491.08 2.201.228a4.75 4.75 0 0 0 7.093 5.862A8 8 0 0 1 21.75 12c0 4.913-4.45 8.75-9.75 8.75-1.23 0-2.407-.207-3.493-.581l-4.121 2.475a.75.75 0 0 1-1.126-.767l.8-4.797C2.926 15.655 2.25 13.902 2.25 12c0-4.913 4.45-8.75 9.75-8.75m6.5-1a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5"
  />
);

export const TalkBubbleBadgeFilledIcon = createIcon(
  path,
  "TalkBubbleBadgeFilledIcon"
);

export default TalkBubbleBadgeFilledIcon;
