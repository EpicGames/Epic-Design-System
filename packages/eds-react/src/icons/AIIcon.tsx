import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-13 1.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75zm10 3a.75.75 0 0 1 .75.75v7a.75.75 0 0 1-1.5 0v-7a.75.75 0 0 1 .75-.75m-4.877.01a.75.75 0 0 1 .598.534l2 7a.75.75 0 1 1-1.442.412l-.558-1.956H8.779l-.558 1.956a.75.75 0 1 1-1.442-.412l2-7 .043-.116A.75.75 0 0 1 9.5 7.75h1zm-1.415 4.49h1.584L10 9.479z"
  />
);

export const AIIcon = createIcon(path, "AIIcon");

export default AIIcon;
