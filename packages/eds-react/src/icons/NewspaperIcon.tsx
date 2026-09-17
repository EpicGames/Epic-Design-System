import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.5 4.25a2.25 2.25 0 0 1 2.25 2.25v12a2.25 2.25 0 0 1-2.25 2.25H4l-.08-.005A2.747 2.747 0 0 1 1.25 18V7a.75.75 0 0 1 1.5 0v11a1.25 1.25 0 1 0 2.5 0V6.5A2.25 2.25 0 0 1 7.5 4.25zm-13 1.5a.75.75 0 0 0-.75.75V18c0 .45-.11.875-.303 1.25H20.5a.75.75 0 0 0 .75-.75v-12a.75.75 0 0 0-.75-.75zM19 16.25a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1 0-1.5zm0-3a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1 0-1.5zm-7-6a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75V8A.75.75 0 0 1 9 7.25zm7 3a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5zm0-3a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5z"
  />
);

export const NewspaperIcon = createIcon(path, "NewspaperIcon");

export default NewspaperIcon;
