import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.5 2.25a2.25 2.25 0 0 1 2.25 2.25v15a2.25 2.25 0 0 1-2.25 2.25h-11a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25zm-11 1.5a.75.75 0 0 0-.75.75v15c0 .414.336.75.75.75h11a.75.75 0 0 0 .75-.75v-15a.75.75 0 0 0-.75-.75zm6.5 12.5a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1 0-1.5zm2-3a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1 0-1.5zm-3-7a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75V7A.75.75 0 0 1 9 6.25z"
  />
);

export const NoteIcon = createIcon(path, "NoteIcon");

export default NoteIcon;
