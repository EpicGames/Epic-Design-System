import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M9.098 14.257c.225.03.427.16.546.357L12 18.541l2.356-3.927A.75.75 0 0 1 15 14.25h.548a3.25 3.25 0 0 1 3.153 2.462l1.026 4.106a.75.75 0 0 1-.727.932H5a.75.75 0 0 1-.728-.932L5.3 16.712a3.25 3.25 0 0 1 3.153-2.462H9zm7.624-5.748a4.75 4.75 0 0 1-9.445 0l3.555 1.017.064.018.153.038.071.016.255.046c.598.089 1.21.049 1.793-.118zm-5.34-6.113a2.25 2.25 0 0 1 1.236 0l6.588 1.883a.75.75 0 0 1 0 1.441l-6.588 1.883a2.25 2.25 0 0 1-1.236 0L5.75 5.993V11a.75.75 0 0 1-1.5 0V5a.75.75 0 0 1 .544-.721z"
  />
);

export const StudentFilledIcon = createIcon(path, "StudentFilledIcon");

export default StudentFilledIcon;
