import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.5 4.75A2.25 2.25 0 0 1 22.75 7v10a2.25 2.25 0 0 1-2.25 2.25h-17A2.25 2.25 0 0 1 1.25 17V7A2.25 2.25 0 0 1 3.5 4.75zm-17 1.5a.75.75 0 0 0-.75.75v10c0 .414.336.75.75.75h17a.75.75 0 0 0 .75-.75V7a.75.75 0 0 0-.75-.75zM6 14a1 1 0 1 1 0 2 1 1 0 0 1 0-2m9 0a1 1 0 1 1 0 2H9a1 1 0 1 1 0-2zm3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2M6 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2M6 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
  />
);

export const KeyboardIcon = createIcon(path, "KeyboardIcon");

export default KeyboardIcon;
