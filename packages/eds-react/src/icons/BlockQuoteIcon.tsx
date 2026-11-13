import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M3 10.75a.75.75 0 0 1 .75.75v8a.75.75 0 0 1-1.5 0v-8a.75.75 0 0 1 .75-.75m18 7.5a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1 0-1.5zm0-7a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1 0-1.5zm0-7a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5z"
  />
);

export const BlockQuoteIcon = createIcon(path, "BlockQuoteIcon");

export default BlockQuoteIcon;
