import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.5 2.25a2.25 2.25 0 0 1 2.25 2.25v15a2.25 2.25 0 0 1-2.25 2.25h-11a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25zm-8.5 14a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5zm0-3a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5zm0-7a.75.75 0 0 0-.75.75v3c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75V7a.75.75 0 0 0-.75-.75z"
  />
);

export const NoteFilledIcon = createIcon(path, "NoteFilledIcon");

export default NoteFilledIcon;
