import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.553 19.734A10.6 10.6 0 0 1 12 20.75c-1.23 0-2.407-.207-3.493-.581l-4.121 2.475a.75.75 0 0 1-1.126-.767l.8-4.797C2.926 15.655 2.25 13.902 2.25 12c0-1.83.617-3.512 1.667-4.901zM2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 0 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m9.53.78c5.3 0 9.75 3.837 9.75 8.75 0 1.83-.619 3.511-1.668 4.9L7.446 4.265A10.6 10.6 0 0 1 12 3.25"
  />
);

export const TalkBubbleSlashFilledIcon = createIcon(
  path,
  "TalkBubbleSlashFilledIcon"
);

export default TalkBubbleSlashFilledIcon;
