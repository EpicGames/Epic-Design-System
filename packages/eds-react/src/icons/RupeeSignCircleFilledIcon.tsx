import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m-2.5 5a.75.75 0 0 0 0 1.5h1.25a2 2 0 0 1 1.935 1.5H9.5a.75.75 0 0 0 0 1.5h2.98c-.346.597-.99 1-1.73 1H9.5a.75.75 0 0 0-.46 1.342l4.5 3.5a.75.75 0 0 0 .92-1.184l-2.898-2.255a3.5 3.5 0 0 0 2.543-2.403H15a.75.75 0 0 0 0-1.5h-.786a3.5 3.5 0 0 0-.592-1.5H15a.75.75 0 0 0 0-1.5z"
  />
);

export const RupeeSignCircleFilledIcon = createIcon(
  path,
  "RupeeSignCircleFilledIcon"
);

export default RupeeSignCircleFilledIcon;
