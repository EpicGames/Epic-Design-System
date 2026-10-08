import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 4.25A3.75 3.75 0 0 1 21.75 8v8A3.75 3.75 0 0 1 18 19.75h-3.197a.75.75 0 0 0-.624.334l-1.555 2.332a.75.75 0 0 1-1.248 0l-1.555-2.332a.75.75 0 0 0-.624-.334H6A3.75 3.75 0 0 1 2.25 16V8A3.75 3.75 0 0 1 6 4.25zM12 14.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m0-7a1.09 1.09 0 0 0-1.081 1.238l.514 3.767a.573.573 0 0 0 1.134 0l.514-3.767A1.09 1.09 0 0 0 12 7.5"
  />
);

export const PromptExclamationFilledIcon = createIcon(
  path,
  "PromptExclamationFilledIcon"
);

export default PromptExclamationFilledIcon;
