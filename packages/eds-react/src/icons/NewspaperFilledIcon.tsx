import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.5 4.25a2.25 2.25 0 0 1 2.25 2.25v12a2.25 2.25 0 0 1-2.25 2.25H4l-.08-.005A2.747 2.747 0 0 1 1.25 18V7a.75.75 0 0 1 1.5 0v11a1.25 1.25 0 1 0 2.5 0V6.5A2.25 2.25 0 0 1 7.5 4.25zM9 16.25a.75.75 0 0 0 0 1.5h10a.75.75 0 0 0 0-1.5zm0-3a.75.75 0 0 0 0 1.5h10a.75.75 0 0 0 0-1.5zm0-6a.75.75 0 0 0-.75.75v3c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75V8a.75.75 0 0 0-.75-.75zm6 3a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5zm0-3a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5z"
  />
);

export const NewspaperFilledIcon = createIcon(path, "NewspaperFilledIcon");

export default NewspaperFilledIcon;
