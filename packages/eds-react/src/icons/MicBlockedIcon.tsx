import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-6.48 9a7.3 7.3 0 0 0 1.005 1.5H9a.75.75 0 0 1 0-1.5zm4.052.237a4.25 4.25 0 0 0 5.915-5.915zM18 13.75a4.25 4.25 0 0 0-3.488 6.677l5.915-5.915A4.23 4.23 0 0 0 18 13.75m-13-3.5a.75.75 0 0 1 .75.75v1a6.25 6.25 0 0 0 5.003 6.125q.015.8.194 1.552A7.75 7.75 0 0 1 4.25 12v-1a.75.75 0 0 1 .75-.75m7-9A4.75 4.75 0 0 1 16.75 6v4.858a7.2 7.2 0 0 0-1.5.432V6a3.25 3.25 0 0 0-6.5 0v6a3.25 3.25 0 0 0 2.568 3.178q-.29.687-.435 1.438A4.75 4.75 0 0 1 7.25 12V6A4.75 4.75 0 0 1 12 1.25"
  />
);

export const MicBlockedIcon = createIcon(path, "MicBlockedIcon");

export default MicBlockedIcon;
