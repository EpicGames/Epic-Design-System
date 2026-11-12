import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13 1.25A2.75 2.75 0 0 1 15.75 4v.25h1.75a2.25 2.25 0 0 1 2.25 2.25V18A3.75 3.75 0 0 1 16 21.75H8A3.75 3.75 0 0 1 4.25 18V6.5A2.25 2.25 0 0 1 6.5 4.25h1.75V4A2.75 2.75 0 0 1 11 1.25zM18.25 12a3.74 3.74 0 0 1-2.25.75h-.25V16a.75.75 0 0 1-1.5 0v-3.25h-4.5V16a.75.75 0 0 1-1.5 0v-3.25H8A3.74 3.74 0 0 1 5.75 12v6A2.25 2.25 0 0 0 8 20.25h8A2.25 2.25 0 0 0 18.25 18zM6.5 5.75a.75.75 0 0 0-.75.75V9A2.25 2.25 0 0 0 8 11.25h8A2.25 2.25 0 0 0 18.25 9V6.5a.75.75 0 0 0-.75-.75zm4.5-3c-.69 0-1.25.56-1.25 1.25v.25h4.5V4c0-.69-.56-1.25-1.25-1.25z"
  />
);

export const BackpackIcon = createIcon(path, "BackpackIcon");

export default BackpackIcon;
