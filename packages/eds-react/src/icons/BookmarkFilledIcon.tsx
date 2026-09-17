import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.5 2.25a2.25 2.25 0 0 1 2.25 2.25V21a.75.75 0 0 1-1.238.57L12 15.986 5.488 21.57A.75.75 0 0 1 4.25 21V4.5A2.25 2.25 0 0 1 6.5 2.25z"
  />
);

export const BookmarkFilledIcon = createIcon(path, "BookmarkFilledIcon");

export default BookmarkFilledIcon;
