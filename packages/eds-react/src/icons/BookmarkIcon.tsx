import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.5 2.25a2.25 2.25 0 0 1 2.25 2.25V21a.75.75 0 0 1-1.238.57L12 15.986 5.488 21.57A.75.75 0 0 1 4.25 21V4.5A2.25 2.25 0 0 1 6.5 2.25zm-11 1.5a.75.75 0 0 0-.75.75v14.87l5.762-4.94.111-.078a.75.75 0 0 1 .865.079l5.762 4.938V4.5a.75.75 0 0 0-.75-.75z"
  />
);

export const BookmarkIcon = createIcon(path, "BookmarkIcon");

export default BookmarkIcon;
