import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.5 2.25a2.25 2.25 0 0 1 2.25 2.25V21a.75.75 0 0 1-1.122.651L15.5 19.863l-3.128 1.788a.75.75 0 0 1-.744 0L8.5 19.863l-3.128 1.788A.75.75 0 0 1 4.25 21V4.5A2.25 2.25 0 0 1 6.5 2.25zm-11 1.5a.75.75 0 0 0-.75.75v15.207l2.378-1.358.089-.043a.75.75 0 0 1 .655.043L12 20.136l3.128-1.787.089-.043a.75.75 0 0 1 .655.043l2.378 1.358V4.5a.75.75 0 0 0-.75-.75zm3.47 2.72a.75.75 0 1 1 1.06 1.06l-.72.72H12A3.75 3.75 0 0 1 15.75 12v2.5a.75.75 0 0 1-1.5 0V12A2.25 2.25 0 0 0 12 9.75h-1.69l.72.72a.75.75 0 1 1-1.06 1.06L7.44 9z"
  />
);

export const ReceiptArrowTurnUpLeftIcon = createIcon(
  path,
  "ReceiptArrowTurnUpLeftIcon"
);

export default ReceiptArrowTurnUpLeftIcon;
