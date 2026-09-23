import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 8.25a6.75 6.75 0 1 1 0 13.5 6.75 6.75 0 0 1 0-13.5m.421 3.629a.75.75 0 0 0-.7-.075l-1.25.5a.75.75 0 0 0 .557 1.392l.222-.089v3.143h-.5a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5h-.5V12.5a.75.75 0 0 0-.329-.621M8.706 2.5a.5.5 0 0 1 .438.257l2.232 4.018a8.22 8.22 0 0 0-5.185 2.368l-3.278-5.9A.5.5 0 0 1 3.35 2.5zm11.945 0a.5.5 0 0 1 .437.743l-3.278 5.9a8.22 8.22 0 0 0-5.186-2.368l2.234-4.018a.5.5 0 0 1 .436-.257z"
  />
);

export const Medal1FilledIcon = createIcon(path, "Medal1FilledIcon");

export default Medal1FilledIcon;
