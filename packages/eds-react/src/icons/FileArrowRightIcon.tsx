import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <>
    <path
      fillOpacity=".95"
      d="M13.379 2.25a2.25 2.25 0 0 1 1.59.66l4.122 4.12c.422.422.659.994.659 1.591v2.343a7.2 7.2 0 0 0-1.5-.208V9.75H14A1.75 1.75 0 0 1 12.25 8V3.75H6.5a.75.75 0 0 0-.75.75v15c0 .414.336.75.75.75h4.608q.26.797.686 1.5H6.5a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25zM13.75 8c0 .138.112.25.25.25h4.148a.8.8 0 0 0-.118-.16l-4.12-4.12a.8.8 0 0 0-.16-.118z"
    />
    <path
      fillOpacity=".95"
      d="M18 23.75a5.75 5.75 0 1 1 0-11.5 5.75 5.75 0 0 1 0 11.5m-.03-2.72a.75.75 0 0 0 1.06 0L22.06 18l-3.03-3.03a.75.75 0 1 0-1.06 1.06l1.22 1.22H15a.75.75 0 0 0 0 1.5h4.19l-1.22 1.22a.75.75 0 0 0 0 1.06"
    />
  </>
);

export const FileArrowRightIcon = createIcon(path, "FileArrowRightIcon");

export default FileArrowRightIcon;
