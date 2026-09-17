import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.52 3.462a4.414 4.414 0 1 1 6.244 6.243l-7.661 7.662a2.58 2.58 0 0 1-3.649-3.65l5.016-5.015a.75.75 0 0 1 1.06 1.06L8.515 14.78a1.08 1.08 0 0 0 1.527 1.528l7.661-7.662a2.915 2.915 0 1 0-4.122-4.123L5.92 12.184a4.75 4.75 0 0 0 6.718 6.717l5.015-5.015a.751.751 0 0 1 1.062 1.06l-5.017 5.016a6.25 6.25 0 0 1-8.838-8.839z"
  />
);

export const PaperClipIcon = createIcon(path, "PaperClipIcon");

export default PaperClipIcon;
