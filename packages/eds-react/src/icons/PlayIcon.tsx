import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.25 4.246a1.5 1.5 0 0 1 2.202-1.327L22.1 10.674c1.064.564 1.064 2.088 0 2.652L7.452 21.08a1.5 1.5 0 0 1-2.202-1.326zm1.5 15.507L21.398 12 6.75 4.246z"
  />
);

export const PlayIcon = createIcon(path, "PlayIcon");

export default PlayIcon;
