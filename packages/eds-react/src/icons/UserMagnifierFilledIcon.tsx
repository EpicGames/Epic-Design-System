import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.25 12.25a5 5 0 0 1 4.17 7.757l2.037 2.036a1 1 0 0 1-1.414 1.414l-2.036-2.036a5 5 0 1 1-2.757-9.17m-5.767 2a6.5 6.5 0 0 0-.733 3c0 1.747.69 3.332 1.811 4.5H5a.75.75 0 0 1-.728-.932L5.3 16.712a3.25 3.25 0 0 1 3.153-2.462zm5.767-.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M12 2.25a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5"
  />
);

export const UserMagnifierFilledIcon = createIcon(
  path,
  "UserMagnifierFilledIcon"
);

export default UserMagnifierFilledIcon;
