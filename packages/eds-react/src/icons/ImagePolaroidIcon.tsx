import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM4.75 18.5c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75v-1.75H4.75zm0-4.19v.94h9.44L9 10.06zm.75-9.56a.75.75 0 0 0-.75.75v6.69l3.72-3.72.056-.052a.75.75 0 0 1 1.004.052l6.78 6.78h2.94V5.5a.75.75 0 0 0-.75-.75zM15.5 7a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3"
  />
);

export const ImagePolaroidIcon = createIcon(path, "ImagePolaroidIcon");

export default ImagePolaroidIcon;
