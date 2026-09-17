import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.25 5.56c0-1.257 1.455-1.956 2.438-1.17l8.048 6.44a1.5 1.5 0 0 1 0 2.341l-8.049 6.44c-.982.785-2.437.086-2.437-1.171v-4.88l-7.562 6.05c-.983.786-2.438.087-2.438-1.17V5.56c0-1.257 1.455-1.956 2.438-1.17l7.562 6.05zm-8.5 12.88L11.8 12 3.75 5.56zm10 0L21.8 12l-8.05-6.44z"
  />
);

export const ForwardIcon = createIcon(path, "ForwardIcon");

export default ForwardIcon;
