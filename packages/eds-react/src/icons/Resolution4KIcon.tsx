import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.31 4.704a.751.751 0 0 1 1.38.592L15.814 12l2.874 6.704a.75.75 0 0 1-1.379.592l-2.56-5.975V19a.75.75 0 0 1-1.5 0V5a.75.75 0 0 1 1.5 0v5.678zM10 4.25a.75.75 0 0 1 .75.75v8.25H11a.75.75 0 0 1 0 1.5h-.25V19a.75.75 0 0 1-1.5 0v-4.25H5a.75.75 0 0 1-.656-1.115l5-9 .003.001A.75.75 0 0 1 10 4.25m-3.726 9H9.25V7.893z"
  />
);

export const Resolution4KIcon = createIcon(path, "Resolution4KIcon");

export default Resolution4KIcon;
