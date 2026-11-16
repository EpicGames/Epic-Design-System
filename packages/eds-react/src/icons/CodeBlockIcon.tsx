import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V16a.75.75 0 0 1 1.5 0v1.5c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-11a.75.75 0 0 0-.75-.75H18a.75.75 0 0 1 0-1.5zM8.25 2.85a.765.765 0 0 1 1.5.3l-2 10a.765.765 0 0 1-1.5-.3zM3.959 4.96a.765.765 0 0 1 1.082 1.08L3.082 8l1.959 1.958a.765.765 0 0 1-1.082 1.082L.918 8.001zm7 0a.765.765 0 0 1 1.082 0L15.082 8l-3.041 3.041a.765.765 0 0 1-1.082-1.082L12.918 8l-1.959-1.959a.765.765 0 0 1 0-1.082"
  />
);

export const CodeBlockIcon = createIcon(path, "CodeBlockIcon");

export default CodeBlockIcon;
