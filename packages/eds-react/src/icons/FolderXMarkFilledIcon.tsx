import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-9.621-9a2.25 2.25 0 0 1 1.59.66l2.342 2.34H19.5a2.25 2.25 0 0 1 2.25 2.25v3.294a7.25 7.25 0 0 0-10.459 8.956H4.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 4.5 3.25zM20.53 15.47a.75.75 0 0 0-1.06 0L18 16.94l-1.47-1.47a.75.75 0 0 0-1.06 1.06L16.94 18l-1.47 1.47a.75.75 0 0 0 1.06 1.06L18 19.06l1.47 1.47a.75.75 0 0 0 1.06-1.06L19.06 18l1.47-1.47a.75.75 0 0 0 0-1.06"
  />
);

export const FolderXMarkFilledIcon = createIcon(path, "FolderXMarkFilledIcon");

export default FolderXMarkFilledIcon;
