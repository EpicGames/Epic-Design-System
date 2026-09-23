import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m9.94 20.121-.35.349a2.25 2.25 0 0 1-3.18 0l-.91-.91-1.97 1.97a.75.75 0 0 1-1.06-1.06l1.97-1.97-.91-.91a2.25 2.25 0 0 1 0-3.18l.349-.35zM16.47 2.47a.75.75 0 1 1 1.06 1.06L14.56 6.5l2.94 2.94 2.97-2.97a.75.75 0 1 1 1.06 1.06l-2.97 2.97.91.91a2.25 2.25 0 0 1 0 3.18l-4.88 4.88a2.25 2.25 0 0 1-3.18 0l-6.88-6.88-.154-.17a2.25 2.25 0 0 1 .154-3.01l4.88-4.88a2.25 2.25 0 0 1 3.18 0l.91.91z"
  />
);

export const PowerCordFilledIcon = createIcon(path, "PowerCordFilledIcon");

export default PowerCordFilledIcon;
