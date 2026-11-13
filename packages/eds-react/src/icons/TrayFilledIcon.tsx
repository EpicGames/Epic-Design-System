import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.96 4.25a2.25 2.25 0 0 1 2.107 1.46l2.445 6.517c.157.421.238.867.238 1.317V18.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-4.956c0-.45.08-.896.238-1.317L4.933 5.71a2.25 2.25 0 0 1 2.106-1.46zm-9.92 1.5a.75.75 0 0 0-.703.486l-2.272 6.056q.212-.041.435-.042h1.573c.852 0 1.63.482 2.012 1.244l.17.341a.75.75 0 0 0 .672.415h6.146a.75.75 0 0 0 .671-.415l.171-.34a2.25 2.25 0 0 1 2.012-1.245H19.5q.222 0 .434.042l-2.27-6.056a.75.75 0 0 0-.703-.486z"
  />
);

export const TrayFilledIcon = createIcon(path, "TrayFilledIcon");

export default TrayFilledIcon;
