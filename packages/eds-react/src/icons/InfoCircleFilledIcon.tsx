import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m-1.5 9a.75.75 0 0 0 0 1.5h.75v3.75a.75.75 0 0 0 1.5 0V12a.75.75 0 0 0-.673-.746L12 11.25zM12 6.875a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25"
  />
);

export const InfoCircleFilledIcon = createIcon(path, "InfoCircleFilledIcon");

export default InfoCircleFilledIcon;
