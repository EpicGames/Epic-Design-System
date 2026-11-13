import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.5 2.25a3.25 3.25 0 0 1 3 2h11a2.25 2.25 0 0 1 2.25 2.25v1.379a2.25 2.25 0 0 0-1.5-.001V6.5a.75.75 0 0 0-.75-.75H8.75V14a.75.75 0 0 1-.75.75H5.5a1.75 1.75 0 1 0 0 3.5h4.378a2.25 2.25 0 0 0 0 1.5H5.5a3.25 3.25 0 0 1-3.25-3.25v-11A3.25 3.25 0 0 1 5.5 2.25m14.97 7.22a.75.75 0 0 1 1.28.53v9a.75.75 0 0 1-.75.75h-9a.75.75 0 0 1-.53-1.28zm-6.66 8.78h6.44v-6.44zM5.5 3.75A1.75 1.75 0 0 0 3.75 5.5v8.262a3.23 3.23 0 0 1 1.75-.512h1.75V5.5A1.75 1.75 0 0 0 5.5 3.75"
  />
);

export const TemplateIcon = createIcon(path, "TemplateIcon");

export default TemplateIcon;
