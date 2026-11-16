import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.447 1.493a.75.75 0 0 1 1.28.689L13.96 9.25H20a.75.75 0 0 1 .553 1.257l-11 12a.75.75 0 0 1-1.28-.689l1.767-7.068H4a.75.75 0 0 1-.553-1.257zM5.705 13.25H11a.75.75 0 0 1 .727.932l-1.284 5.132 7.852-8.564H13a.75.75 0 0 1-.728-.932l1.284-5.133z"
  />
);

export const BoltIcon = createIcon(path, "BoltIcon");

export default BoltIcon;
