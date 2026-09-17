import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m14.275 17.457c-.05 1.046-1.304 1.578-2.09.858l-4.875-4.47a.25.25 0 0 0-.169-.065H7a1.75 1.75 0 0 1-1.75-1.75v-5c0-.308.08-.597.22-.849zm-2.09-16.712c.802-.735 2.095-.166 2.095.922v9.431l-6.403-6.403z"
  />
);

export const SpeakerSlashFilledIcon = createIcon(
  path,
  "SpeakerSlashFilledIcon"
);

export default SpeakerSlashFilledIcon;
