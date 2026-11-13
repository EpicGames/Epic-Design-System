import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.5 2.25a2.25 2.25 0 0 1 2.25 2.25V21a.75.75 0 0 1-1.122.651L15.5 19.863l-3.128 1.788a.75.75 0 0 1-.744 0L8.5 19.863l-3.128 1.788A.75.75 0 0 1 4.25 21V4.5A2.25 2.25 0 0 1 6.5 2.25zm-9 11a.75.75 0 0 0 0 1.5H12a.75.75 0 0 0 0-1.5zm0-3a.75.75 0 0 0 0 1.5h7a.75.75 0 0 0 0-1.5zm0-3a.75.75 0 0 0 0 1.5h7a.75.75 0 0 0 0-1.5z"
  />
);

export const ReceiptFilledIcon = createIcon(path, "ReceiptFilledIcon");

export default ReceiptFilledIcon;
