import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.5 2.25a2.25 2.25 0 0 1 2.25 2.25V21a.75.75 0 0 1-1.122.651L15.5 19.863l-3.128 1.788a.75.75 0 0 1-.744 0L8.5 19.863l-3.128 1.788A.75.75 0 0 1 4.25 21V4.5A2.25 2.25 0 0 1 6.5 2.25zm-6.47 4.22a.75.75 0 0 0-1.06 0L7.44 9l2.53 2.53a.75.75 0 1 0 1.06-1.06l-.72-.72H12A2.25 2.25 0 0 1 14.25 12v2.5a.75.75 0 0 0 1.5 0V12A3.75 3.75 0 0 0 12 8.25h-1.69l.72-.72a.75.75 0 0 0 0-1.06"
  />
);

export const ReceiptArrowTurnUpLeftFilledIcon = createIcon(
  path,
  "ReceiptArrowTurnUpLeftFilledIcon"
);

export default ReceiptArrowTurnUpLeftFilledIcon;
