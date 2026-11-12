import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.218 2.553a1.75 1.75 0 0 1 2.532 1.565V7.25H19a3.75 3.75 0 0 1 0 7.5h-.25v3.132a1.75 1.75 0 0 1-2.532 1.565L9.98 16.33l.479 2.87a2.19 2.19 0 0 1-2.161 2.551 2.55 2.55 0 0 1-2.421-1.745L4.362 15.46A4.752 4.752 0 0 1 6 6.25h2.823zM7.3 19.53c.143.43.545.719.998.719a.69.69 0 0 0 .681-.805l-.616-3.695H6.041zm9.95-15.412a.25.25 0 0 0-.361-.224L9.75 7.463v7.073l7.139 3.57a.25.25 0 0 0 .361-.224zM6 7.75a3.25 3.25 0 0 0 0 6.5h2.25v-6.5zm12.75 5.5H19a2.25 2.25 0 0 0 0-4.5h-.25z"
  />
);

export const BullhornIcon = createIcon(path, "BullhornIcon");

export default BullhornIcon;
