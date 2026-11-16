import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 3a2.122 2.122 0 0 1 3 3l-4 4 2.384 8.146a1.5 1.5 0 0 1-.38 1.483l-1.36 1.361a.5.5 0 0 1-.81-.147L13.5 13.5l-4 4v2.793a.5.5 0 0 1-.147.353L7.99 22.01a.5.5 0 0 1-.8-.13L5.5 18.5l-3.38-1.69a.5.5 0 0 1-.13-.8l1.363-1.364a.5.5 0 0 1 .354-.146H6.5l4-4-7.343-3.335a.5.5 0 0 1-.147-.81l1.361-1.36a1.5 1.5 0 0 1 1.482-.379L14 7z"
  />
);

export const PlaneFilledIcon = createIcon(path, "PlaneFilledIcon");

export default PlaneFilledIcon;
