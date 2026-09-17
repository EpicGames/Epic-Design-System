import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <>
    <path
      fillOpacity=".95"
      d="M12.25 8c0 .966.784 1.75 1.75 1.75h5.75v1.214a7.25 7.25 0 0 0-7.956 10.786H6.5a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25h5.75zm1.5-5.717c.459.077.886.293 1.22.626l4.12 4.121c.334.334.55.761.627 1.22H14a.25.25 0 0 1-.25-.25z"
    />
    <path
      fillOpacity=".95"
      d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m.03 2.72a.75.75 0 0 0-1.06 0L13.94 18l3.03 3.03a.75.75 0 1 0 1.06-1.06l-1.22-1.22H21a.75.75 0 0 0 0-1.5h-4.19l1.22-1.22a.75.75 0 0 0 0-1.06"
    />
  </>
);

export const FileArrowLeftFilledIcon = createIcon(
  path,
  "FileArrowLeftFilledIcon"
);

export default FileArrowLeftFilledIcon;
