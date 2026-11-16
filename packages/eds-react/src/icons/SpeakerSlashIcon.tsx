import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m4.28 7.462V14.5c0 .138.112.25.25.25h2.611c.438 0 .86.164 1.183.46l4.456 4.084v-.862l1.495 1.495c-.05 1.045-1.304 1.578-2.09.858l-4.875-4.47a.25.25 0 0 0-.169-.065H7a1.75 1.75 0 0 1-1.75-1.75v-5c0-.308.08-.597.22-.849zm7.905-6.717c.802-.735 2.095-.166 2.095.922v9.431l-1.5-1.5V4.705l-3.842 3.522-1.061-1.062z"
  />
);

export const SpeakerSlashIcon = createIcon(path, "SpeakerSlashIcon");

export default SpeakerSlashIcon;
