import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m3.626 8.205.01.006 7.615 4.23v9.448a2.3 2.3 0 0 1-.375-.172l-6.728-3.884a2.25 2.25 0 0 1-1.125-1.949V8.116q0-.126.015-.25zm17.336-.339q.015.124.015.25v7.768c0 .804-.428 1.547-1.125 1.95l-6.726 3.883q-.18.104-.375.172V12.44l7.614-4.23.011-.006zM10.876 2.283a2.25 2.25 0 0 1 2.25 0l6.727 3.884q.25.147.453.346l-.67.387-7.635 4.242L4.364 6.9l-.67-.387q.203-.2.454-.346z"
  />
);

export const CubeFilledIcon = createIcon(path, "CubeFilledIcon");

export default CubeFilledIcon;
