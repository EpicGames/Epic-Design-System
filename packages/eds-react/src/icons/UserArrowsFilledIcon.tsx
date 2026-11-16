import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15 18.25a.75.75 0 0 1 0 1.5h-.318a3.75 3.75 0 0 0 6.678-.084.75.75 0 0 1 1.344.668 5.25 5.25 0 0 1-8.958.741A.75.75 0 0 1 12.25 21v-2.75zm-2.61-4c-.117.176-.23.356-.33.543l-.108.205c-.29.585-.3 1.236-.084 1.803a1.5 1.5 0 0 0-1.118 1.449V21l.012.23q.029.272.119.52H5a.75.75 0 0 1-.728-.932L5.3 16.712a3.25 3.25 0 0 1 3.153-2.462zm5.61-1.5a5.24 5.24 0 0 1 4.253 2.174.75.75 0 0 1 1.497.076v2.75H21a.75.75 0 0 1 0-1.5h.317a3.75 3.75 0 0 0-6.677.084.75.75 0 0 1-1.344-.668A5.25 5.25 0 0 1 18 12.75m-6-10.5a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5"
  />
);

export const UserArrowsFilledIcon = createIcon(path, "UserArrowsFilledIcon");

export default UserArrowsFilledIcon;
