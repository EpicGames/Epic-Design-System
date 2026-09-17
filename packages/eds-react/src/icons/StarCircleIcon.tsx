import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5m0 2.5c.153 0 .293.087.361.225l1.488 2.999 3.325.485a.405.405 0 0 1 .223.69L14.99 12.98l.569 3.296a.406.406 0 0 1-.586.427L12 15.145l-2.975 1.56a.404.404 0 0 1-.585-.428l.568-3.296-2.404-2.333a.405.405 0 0 1 .222-.689l3.325-.485 1.487-3 .029-.048A.4.4 0 0 1 12 6.25"
  />
);

export const StarCircleIcon = createIcon(path, "StarCircleIcon");

export default StarCircleIcon;
