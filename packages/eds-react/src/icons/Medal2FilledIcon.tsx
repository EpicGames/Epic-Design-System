import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 8.25a6.75 6.75 0 1 1 0 13.5 6.75 6.75 0 0 1 0-13.5m1.549 4.065a2 2 0 0 0-3.138-.08l-.237.285a.75.75 0 0 0 1.152.96l.238-.285a.501.501 0 0 1 .792.613l-2.34 3.255a.75.75 0 0 0 .61 1.187h2.75a.75.75 0 0 0 0-1.5h-1.288l1.485-2.066a2 2 0 0 0-.024-2.369M8.706 2.5a.5.5 0 0 1 .438.257l2.232 4.018a8.22 8.22 0 0 0-5.185 2.368l-3.278-5.9A.5.5 0 0 1 3.35 2.5zm11.945 0a.5.5 0 0 1 .437.743l-3.278 5.9a8.22 8.22 0 0 0-5.186-2.368l2.234-4.018a.5.5 0 0 1 .436-.257z"
  />
);

export const Medal2FilledIcon = createIcon(path, "Medal2FilledIcon");

export default Medal2FilledIcon;
