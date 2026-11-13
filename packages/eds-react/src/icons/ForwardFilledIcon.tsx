import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.25 5.561c0-1.258 1.455-1.957 2.438-1.17l8.048 6.438a1.5 1.5 0 0 1 0 2.342l-8.049 6.44c-.982.785-2.437.086-2.437-1.171v-4.88l-7.562 6.05c-.983.786-2.438.087-2.438-1.17V5.56c0-1.258 1.455-1.957 2.438-1.17l7.562 6.049z"
  />
);

export const ForwardFilledIcon = createIcon(path, "ForwardFilledIcon");

export default ForwardFilledIcon;
