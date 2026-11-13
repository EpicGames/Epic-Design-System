import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6.5 21.75H3a.75.75 0 0 1 0-1.5h.25V9.46a1.5 1.5 0 0 1 .871-1.362L6.5 7zM15 2.25a1 1 0 0 1 1 1v18.5H8V3.25a1 1 0 0 1 1-1zm4.879 5.848a1.5 1.5 0 0 1 .871 1.362v10.79H21a.75.75 0 0 1 0 1.5h-3.5V7zM11 15.25a.75.75 0 0 0 0 1.5h2a.75.75 0 0 0 0-1.5zm0-4a.75.75 0 0 0 0 1.5h2a.75.75 0 0 0 0-1.5zm0-4a.75.75 0 0 0 0 1.5h2a.75.75 0 0 0 0-1.5z"
  />
);

export const SkyscraperFilledIcon = createIcon(path, "SkyscraperFilledIcon");

export default SkyscraperFilledIcon;
