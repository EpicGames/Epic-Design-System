import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.75c1.543 0 3.372.597 4.703 1.123 1.617.64 2.581 2.194 2.676 3.855l.434 7.602c.261 4.57-3.374 8.42-7.952 8.42-4.668 0-8.335-3.995-7.937-8.645l.64-7.477c.139-1.61 1.095-3.1 2.664-3.727C8.566 2.367 10.432 1.75 12 1.75M5.42 14.232a6.465 6.465 0 1 0 12.896.184l-.153-2.666H5.633zM12 3.25v7h6.078l-.197-3.437c-.066-1.155-.726-2.148-1.73-2.545C14.84 3.749 13.239 3.25 12 3.25"
  />
);

export const ComputerMouseLeftClickIcon = createIcon(
  path,
  "ComputerMouseLeftClickIcon"
);

export default ComputerMouseLeftClickIcon;
