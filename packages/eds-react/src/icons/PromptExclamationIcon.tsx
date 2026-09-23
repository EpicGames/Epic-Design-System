import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 4.25A3.75 3.75 0 0 1 21.75 8v8A3.75 3.75 0 0 1 18 19.75h-3.197a.75.75 0 0 0-.624.334l-1.555 2.332a.75.75 0 0 1-1.248 0l-1.555-2.332a.75.75 0 0 0-.624-.334H6A3.75 3.75 0 0 1 2.25 16V8A3.75 3.75 0 0 1 6 4.25zM6 5.75A2.25 2.25 0 0 0 3.75 8v8A2.25 2.25 0 0 0 6 18.25h3.197a2.25 2.25 0 0 1 1.872 1.002L12 20.648l.93-1.396a2.25 2.25 0 0 1 1.873-1.002H18A2.25 2.25 0 0 0 20.25 16V8A2.25 2.25 0 0 0 18 5.75zm6 8.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-7c.661 0 1.17.583 1.081 1.238l-.514 3.767a.573.573 0 0 1-1.134 0l-.514-3.767A1.09 1.09 0 0 1 12 7.5"
  />
);

export const PromptExclamationIcon = createIcon(path, "PromptExclamationIcon");

export default PromptExclamationIcon;
