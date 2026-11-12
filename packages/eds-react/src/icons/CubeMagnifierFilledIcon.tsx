import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.25 12.25a5 5 0 0 1 4.171 7.757l2.036 2.036a1 1 0 0 1-1.414 1.414l-2.036-2.036a5 5 0 1 1-2.757-9.171M3.626 8.205l.01.006 7.615 4.23v2.302a6.5 6.5 0 0 0-.501 2.507c0 .888.179 1.734.501 2.505v2.134a2.3 2.3 0 0 1-.375-.172l-6.728-3.884a2.25 2.25 0 0 1-1.125-1.949V8.117q0-.128.015-.251zM17.25 13.75a3.5 3.5 0 1 0 0 7.001 3.5 3.5 0 0 0 0-7m3.728-5.633v3.81a6.5 6.5 0 0 0-5.786-.843l5.173-2.873.011-.006.586-.338q.016.123.016.25M10.876 2.283a2.25 2.25 0 0 1 2.25 0l6.727 3.884q.251.147.453.346l-.67.387-7.635 4.242L4.364 6.9l-.67-.387a2.3 2.3 0 0 1 .454-.346z"
  />
);

export const CubeMagnifierFilledIcon = createIcon(
  path,
  "CubeMagnifierFilledIcon"
);

export default CubeMagnifierFilledIcon;
