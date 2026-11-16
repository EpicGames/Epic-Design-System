import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13.573 1.384A.751.751 0 0 1 14.75 2v2.821l6.433-3a.75.75 0 0 1 .997.996L19.178 9.25H22a.751.751 0 0 1 .616 1.178l-.003.005-.01.013-.037.054-.143.204a137 137 0 0 1-2.322 3.195c-1.42 1.896-3.212 4.173-4.62 5.582A7.751 7.751 0 0 1 4.52 8.52c1.408-1.41 3.686-3.2 5.58-4.62a138 138 0 0 1 3.196-2.323l.204-.142.054-.038.014-.01.004-.002zM10 10.25a3.75 3.75 0 1 0 .001 7.501 3.75 3.75 0 0 0 0-7.501"
  />
);

export const CometFilledIcon = createIcon(path, "CometFilledIcon");

export default CometFilledIcon;
