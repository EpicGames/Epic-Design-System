import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.655 3.215c.802-.735 2.095-.166 2.095.922v15.726c0 1.088-1.293 1.657-2.095.922l-4.875-4.47a.25.25 0 0 0-.169-.065H3a1.75 1.75 0 0 1-1.75-1.75v-5c0-.966.784-1.75 1.75-1.75h2.611a.25.25 0 0 0 .17-.065zM6.794 8.79a1.75 1.75 0 0 1-1.183.46H3a.25.25 0 0 0-.25.25v5c0 .138.112.25.25.25h2.611c.438 0 .86.164 1.183.46l4.456 4.084V4.705zm14.176.18a.75.75 0 0 1 1.06 1.06L20.06 12l1.97 1.97a.75.75 0 0 1-1.06 1.06L19 13.06l-1.97 1.97a.75.75 0 0 1-1.06-1.06L17.94 12l-1.97-1.97a.75.75 0 0 1 1.06-1.06L19 10.94z"
  />
);

export const SpeakerXMarkIcon = createIcon(path, "SpeakerXMarkIcon");

export default SpeakerXMarkIcon;
