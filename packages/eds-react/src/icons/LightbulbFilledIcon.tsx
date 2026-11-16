import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.75 18.5a3.75 3.75 0 1 1-7.5 0v-1.25h7.5zM12 1.75A7.25 7.25 0 0 1 19.25 9c0 1.971-.561 3.132-1.283 4.058-.327.42-.722.828-1.01 1.159-.31.354-.577.7-.786 1.118a4 4 0 0 0-.171.418v-.003H8.004a4 4 0 0 0-.175-.415c-.209-.418-.475-.764-.785-1.118-.289-.331-.684-.74-1.01-1.16C5.31 12.133 4.75 10.972 4.75 9A7.25 7.25 0 0 1 12 1.75"
  />
);

export const LightbulbFilledIcon = createIcon(path, "LightbulbFilledIcon");

export default LightbulbFilledIcon;
