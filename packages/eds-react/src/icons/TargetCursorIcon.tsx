import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25A9.75 9.75 0 0 1 21.75 12c0 5.019-3.792 9.151-8.667 9.69a.75.75 0 0 1-.165-1.49A8.25 8.25 0 1 0 3.8 11.082a.75.75 0 0 1-1.49-.165C2.848 6.042 6.98 2.25 12 2.25M9 21l-1.647-3.294L4.03 21.03a.75.75 0 0 1-1.06-1.06l3.323-3.323L3 15l10-4zm3-14.75a5.75 5.75 0 0 1 2.876 10.73.75.75 0 0 1-.751-1.298 4.25 4.25 0 1 0-5.806-5.806.751.751 0 0 1-1.299-.752A5.75 5.75 0 0 1 12 6.25"
  />
);

export const TargetCursorIcon = createIcon(path, "TargetCursorIcon");

export default TargetCursorIcon;
