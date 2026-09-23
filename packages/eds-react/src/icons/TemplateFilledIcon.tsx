import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v1.379a2.25 2.25 0 0 0-2.087.31l-.089.07-.085.074-.08.075-9 9a2.25 2.25 0 0 0-.53 2.342H5.25a1 1 0 0 1-.102-.008q-.073.006-.148.008a2.75 2.75 0 1 1 1.865-4.77c.313.289.697.52 1.123.52.697 0 1.262-.565 1.262-1.262V4.25zm.97 5.22a.75.75 0 0 1 1.28.53v9a.75.75 0 0 1-.75.75h-9a.75.75 0 0 1-.53-1.28zm-6.66 8.78h6.44v-6.44zM5 2.25a2.75 2.75 0 0 1 2.644 2h.106v9.51A4.23 4.23 0 0 0 5 12.75a4.23 4.23 0 0 0-2.75 1.01V5A2.75 2.75 0 0 1 5 2.25"
  />
);

export const TemplateFilledIcon = createIcon(path, "TemplateFilledIcon");

export default TemplateFilledIcon;
