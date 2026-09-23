import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 7.25a4.75 4.75 0 0 1 4.69 4H22a.75.75 0 0 1 0 1.5h-5.31a4.75 4.75 0 0 1-9.38 0H2a.75.75 0 0 1 0-1.5h5.31a4.75 4.75 0 0 1 4.69-4m0 1.5a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5"
  />
);

export const CommitIcon = createIcon(path, "CommitIcon");

export default CommitIcon;
