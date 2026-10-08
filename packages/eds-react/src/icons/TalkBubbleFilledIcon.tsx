import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 3.25c5.3 0 9.75 3.837 9.75 8.75S17.3 20.75 12 20.75c-1.23 0-2.407-.207-3.493-.581l-4.121 2.475a.75.75 0 0 1-1.126-.767l.8-4.797C2.926 15.655 2.25 13.902 2.25 12c0-4.913 4.45-8.75 9.75-8.75"
  />
);

export const TalkBubbleFilledIcon = createIcon(path, "TalkBubbleFilledIcon");

export default TalkBubbleFilledIcon;
