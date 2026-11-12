import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 10.25a.75.75 0 0 1 .75.75v9.19l1.72-1.72a.75.75 0 1 1 1.06 1.06L12 23.06l-3.53-3.53a.75.75 0 1 1 1.06-1.06l1.72 1.72V11a.75.75 0 0 1 .75-.75m0-8a6.75 6.75 0 0 1 6.707 6.005 4.25 4.25 0 0 1-.207 8.495h-4.25v-1.5h4.25a2.75 2.75 0 1 0-.395-5.473.75.75 0 0 1-.856-.746l.001-.029V9a5.25 5.25 0 0 0-10.427-.874.75.75 0 0 1-.755.626L6 8.75a3.25 3.25 0 0 0 0 6.5h3.75v1.5H6a4.75 4.75 0 0 1-.527-9.47A6.75 6.75 0 0 1 12 2.25"
  />
);

export const CloudArrowDownIcon = createIcon(path, "CloudArrowDownIcon");

export default CloudArrowDownIcon;
