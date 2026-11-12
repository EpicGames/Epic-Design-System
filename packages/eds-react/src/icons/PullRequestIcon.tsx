import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6 2.25a3.75 3.75 0 0 1 3.675 3H15A3.75 3.75 0 0 1 18.75 9v5.324A3.752 3.752 0 0 1 18 21.75a3.75 3.75 0 0 1-.75-7.426V9A2.25 2.25 0 0 0 15 6.75H9.675A3.75 3.75 0 0 1 6.75 9.675V20a.75.75 0 0 1-1.5 0V9.675A3.751 3.751 0 0 1 6 2.25m12 13.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5m-12-12a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5"
  />
);

export const PullRequestIcon = createIcon(path, "PullRequestIcon");

export default PullRequestIcon;
