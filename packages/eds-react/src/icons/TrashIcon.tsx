import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M7.603 19.58c.04.381.362.67.745.67h7.304a.75.75 0 0 0 .746-.67l1.106-10.33h1.51L17.89 19.74a2.25 2.25 0 0 1-2.238 2.01H8.348a2.25 2.25 0 0 1-2.238-2.01L4.986 9.25h1.51zm7.226-17.33a2.25 2.25 0 0 1 2.183 1.704l.574 2.296H21a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5h3.414l.574-2.296A2.25 2.25 0 0 1 9.171 2.25zm-5.658 1.5a.75.75 0 0 0-.728.568L7.96 6.25h8.08l-.483-1.932a.75.75 0 0 0-.728-.568z"
  />
);

export const TrashIcon = createIcon(path, "TrashIcon");

export default TrashIcon;
