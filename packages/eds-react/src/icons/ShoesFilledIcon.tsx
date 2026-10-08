import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M22.735 17.75a2.25 2.25 0 0 1-2.235 2h-17a2.25 2.25 0 0 1-2.235-2zM9.855 3.25a2.25 2.25 0 0 1 2.17 1.658l.644 2.362-2.7 2.7a.75.75 0 0 0 1.061 1.06l2.149-2.15q.116.14.285.212l1.677.706-1.671 1.672a.75.75 0 0 0 1.06 1.06l2.103-2.103 4.128 1.738a3.25 3.25 0 0 1 1.989 2.995v1.09H1.25v-6.5h3.626a2.25 2.25 0 0 0 2.223-1.9l.726-4.6zM5.616 7.617a.75.75 0 0 1-.741.633H1.25V7.5A2.25 2.25 0 0 1 3.5 5.25h2.491z"
  />
);

export const ShoesFilledIcon = createIcon(path, "ShoesFilledIcon");

export default ShoesFilledIcon;
