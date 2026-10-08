import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 4.25A3.75 3.75 0 0 1 21.75 8v8A3.75 3.75 0 0 1 18 19.75h-3.197a.75.75 0 0 0-.624.334l-1.555 2.332a.75.75 0 0 1-1.248 0l-1.555-2.332a.75.75 0 0 0-.624-.334H6A3.75 3.75 0 0 1 2.25 16V8A3.75 3.75 0 0 1 6 4.25zm-7.5 7a.75.75 0 0 0 0 1.5h.75V16a.75.75 0 0 0 1.5 0v-4a.75.75 0 0 0-.673-.746L12 11.25zM12 7.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
  />
);

export const PromptInfoFilledIcon = createIcon(path, "PromptInfoFilledIcon");

export default PromptInfoFilledIcon;
