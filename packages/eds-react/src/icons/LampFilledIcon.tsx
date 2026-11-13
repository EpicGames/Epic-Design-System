import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.75 20.25H16a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1 0-1.5h3.25v-5h1.5zm2.406-17.993a2.25 2.25 0 0 1 1.917 1.407l3.623 9.058A.75.75 0 0 1 20 13.75H4a.75.75 0 0 1-.696-1.028l3.623-9.058A2.25 2.25 0 0 1 9.016 2.25h5.968z"
  />
);

export const LampFilledIcon = createIcon(path, "LampFilledIcon");

export default LampFilledIcon;
