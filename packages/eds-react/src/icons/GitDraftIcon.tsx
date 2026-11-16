import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <>
    <path
      fillOpacity=".95"
      fillRule="evenodd"
      d="M18 14.25a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5m0 1.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5"
      clipRule="evenodd"
    />
    <path
      fillOpacity=".95"
      d="M18 8.25a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5m0-6a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5"
    />
    <path
      fillOpacity=".95"
      fillRule="evenodd"
      d="M6 2.25a3.75 3.75 0 0 1 1 7.363v4.773a3.75 3.75 0 1 1-2 0V9.613A3.75 3.75 0 0 1 6 2.25m0 13.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5m0-12a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5"
      clipRule="evenodd"
    />
  </>
);

export const GitDraftIcon = createIcon(path, "GitDraftIcon");

export default GitDraftIcon;
