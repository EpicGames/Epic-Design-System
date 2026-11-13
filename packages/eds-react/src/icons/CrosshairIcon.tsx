import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.25a.75.75 0 0 1 .75.75v1.283a8.75 8.75 0 0 1 7.966 7.967H22a.75.75 0 0 1 0 1.5h-1.284a8.75 8.75 0 0 1-7.966 7.966V22a.75.75 0 0 1-1.5 0v-1.284a8.75 8.75 0 0 1-7.966-7.966H2a.75.75 0 0 1 0-1.5h1.284a8.75 8.75 0 0 1 7.966-7.967V2a.75.75 0 0 1 .75-.75M12.75 6a.75.75 0 0 1-1.5 0V4.788a7.25 7.25 0 0 0-6.462 6.462H6a.75.75 0 0 1 0 1.5H4.788a7.25 7.25 0 0 0 6.462 6.46V18a.75.75 0 0 1 1.5 0v1.21a7.25 7.25 0 0 0 6.462-6.46H18a.75.75 0 0 1 0-1.5h1.212a7.25 7.25 0 0 0-6.462-6.462z"
  />
);

export const CrosshairIcon = createIcon(path, "CrosshairIcon");

export default CrosshairIcon;
