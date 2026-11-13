import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.25 13.75a3 3 0 1 1 0 6 3 3 0 0 1 0-6m14.25-9.5a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25H8.604a4.48 4.48 0 0 0 1.146-3V5.25q-.002-.516-.113-1zm-14.25 11a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m0-13a3.01 3.01 0 0 1 3 3v8.147a4.48 4.48 0 0 0-3-1.147 4.48 4.48 0 0 0-3 1.146V5.25a3 3 0 0 1 3-3"
  />
);

export const WrapperFilledIcon = createIcon(path, "WrapperFilledIcon");

export default WrapperFilledIcon;
