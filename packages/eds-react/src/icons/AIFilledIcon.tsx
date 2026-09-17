import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-3 4.5a.75.75 0 0 0-.75.75v7a.75.75 0 0 0 1.5 0v-7a.75.75 0 0 0-.75-.75m-6 0a.75.75 0 0 0-.678.428l-.043.116-2 7a.75.75 0 1 0 1.442.412l.558-1.956h2.442l.558 1.956a.75.75 0 1 0 1.442-.412l-2-7a.75.75 0 0 0-.598-.534l-.123-.01zm1.292 4.5H9.208L10 9.479z"
  />
);

export const AIFilledIcon = createIcon(path, "AIFilledIcon");

export default AIFilledIcon;
