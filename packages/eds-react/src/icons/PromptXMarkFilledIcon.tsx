import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 4.25A3.75 3.75 0 0 1 21.75 8v8A3.75 3.75 0 0 1 18 19.75h-3.197a.75.75 0 0 0-.624.334l-1.555 2.332a.75.75 0 0 1-1.248 0l-1.555-2.332a.75.75 0 0 0-.624-.334H6A3.75 3.75 0 0 1 2.25 16V8A3.75 3.75 0 0 1 6 4.25zm-2.97 4.72a.75.75 0 0 0-1.06 0L12 10.94l-1.97-1.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.97 1.97a.75.75 0 1 0 1.06 1.06L12 13.06l1.97 1.97a.75.75 0 1 0 1.06-1.06L13.06 12l1.97-1.97a.75.75 0 0 0 0-1.06"
  />
);

export const PromptXMarkFilledIcon = createIcon(path, "PromptXMarkFilledIcon");

export default PromptXMarkFilledIcon;
