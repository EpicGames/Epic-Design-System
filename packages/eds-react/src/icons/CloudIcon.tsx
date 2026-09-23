import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13 3.25a6.75 6.75 0 0 1 6.725 7.324A4.75 4.75 0 0 1 18 19.75H7a5.75 5.75 0 0 1-.527-11.476A6.75 6.75 0 0 1 13 3.25m0 1.5a5.25 5.25 0 0 0-5.178 4.375.75.75 0 0 1-.752.626L7 9.75a4.25 4.25 0 0 0 0 8.5h11a3.25 3.25 0 0 0 .731-6.418.75.75 0 0 1-.569-.867q.087-.469.088-.965c0-2.9-2.35-5.25-5.25-5.25"
  />
);

export const CloudIcon = createIcon(path, "CloudIcon");

export default CloudIcon;
