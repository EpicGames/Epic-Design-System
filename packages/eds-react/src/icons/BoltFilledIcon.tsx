import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.447 1.493a.75.75 0 0 1 1.28.689L13.96 9.25H20a.75.75 0 0 1 .553 1.257l-11 12a.75.75 0 0 1-1.28-.689l1.767-7.068H4a.75.75 0 0 1-.553-1.257z"
  />
);

export const BoltFilledIcon = createIcon(path, "BoltFilledIcon");

export default BoltFilledIcon;
