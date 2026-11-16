import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M3.25 5.25a1.5 1.5 0 0 1 2.206-1.323l12.656 6.75q.072.039.138.083V4.5a.75.75 0 0 1 1.5 0v15a.75.75 0 0 1-1.5 0v-6.262q-.066.046-.138.085l-12.656 6.75A1.5 1.5 0 0 1 3.25 18.75zm1.5 13.5L17.406 12 4.75 5.25z"
  />
);

export const ForwardEndIcon = createIcon(path, "ForwardEndIcon");

export default ForwardEndIcon;
