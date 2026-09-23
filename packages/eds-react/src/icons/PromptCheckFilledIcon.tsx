import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 4.25A3.75 3.75 0 0 1 21.75 8v8A3.75 3.75 0 0 1 18 19.75h-3.197a.75.75 0 0 0-.624.334l-1.555 2.332a.75.75 0 0 1-1.248 0l-1.555-2.332a.75.75 0 0 0-.624-.334H6A3.75 3.75 0 0 1 2.25 16V8A3.75 3.75 0 0 1 6 4.25zm-1.47 4.72a.75.75 0 0 0-1.06 0L11 13.44l-1.97-1.97a.75.75 0 1 0-1.06 1.06L11 15.56l5.53-5.53a.75.75 0 0 0 0-1.06"
  />
);

export const PromptCheckFilledIcon = createIcon(path, "PromptCheckFilledIcon");

export default PromptCheckFilledIcon;
