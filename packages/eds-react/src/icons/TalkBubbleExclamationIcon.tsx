import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 3.25c5.3 0 9.75 3.837 9.75 8.75S17.3 20.75 12 20.75c-1.23 0-2.407-.207-3.493-.581l-4.121 2.475a.75.75 0 0 1-1.126-.767l.8-4.797C2.926 15.655 2.25 13.902 2.25 12c0-4.913 4.45-8.75 9.75-8.75m0 1.5c-4.642 0-8.25 3.327-8.25 7.25 0 1.635.617 3.152 1.674 4.376a.75.75 0 0 1 .172.613l-.59 3.531 3.034-1.819a.75.75 0 0 1 .655-.056A9.2 9.2 0 0 0 12 19.25c4.642 0 8.25-3.326 8.25-7.25S16.642 4.75 12 4.75m0 9.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-7c.661 0 1.17.583 1.081 1.238l-.514 3.767a.573.573 0 0 1-1.134 0l-.514-3.767A1.09 1.09 0 0 1 12 7.5"
  />
);

export const TalkBubbleExclamationIcon = createIcon(
  path,
  "TalkBubbleExclamationIcon"
);

export default TalkBubbleExclamationIcon;
