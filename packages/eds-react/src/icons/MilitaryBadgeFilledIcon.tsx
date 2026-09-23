import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.737 17.798a.75.75 0 0 1 .527 1.404l-8 3a.75.75 0 0 1-.528 0l-8-3a.75.75 0 0 1 .528-1.404l7.736 2.9zm0-3a.75.75 0 0 1 .527 1.404l-8 3a.75.75 0 0 1-.528 0l-8-3a.75.75 0 0 1 .528-1.404l7.736 2.9zm0-3a.75.75 0 0 1 .527 1.404l-8 3a.75.75 0 0 1-.528 0l-8-3a.75.75 0 0 1 .528-1.404l7.736 2.9zM12 1.75c.139 0 .266.079.327.203l1.345 2.714 3.009.438a.366.366 0 0 1 .202.624l-2.177 2.11.514 2.984a.366.366 0 0 1-.53.385L12 9.798l-2.691 1.41a.365.365 0 0 1-.53-.385l.514-2.983-2.176-2.11a.367.367 0 0 1 .201-.625l3.01-.438 1.345-2.714.025-.044A.37.37 0 0 1 12 1.75"
  />
);

export const MilitaryBadgeFilledIcon = createIcon(
  path,
  "MilitaryBadgeFilledIcon"
);

export default MilitaryBadgeFilledIcon;
