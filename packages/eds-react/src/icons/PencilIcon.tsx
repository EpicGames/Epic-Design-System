import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.556 3.384a2.75 2.75 0 0 1 3.888 0l.172.172a2.75 2.75 0 0 1 0 3.889L7.53 20.53a.75.75 0 0 1-.349.198l-4 1a.75.75 0 0 1-.909-.91l1-4 .032-.096a.8.8 0 0 1 .166-.252zM4.675 17.383l-.646 2.586 2.586-.647L15.94 10 14 8.06zm14.71-12.938a1.25 1.25 0 0 0-1.768 0L15.06 7 17 8.94l2.555-2.556a1.25 1.25 0 0 0 0-1.768z"
  />
);

export const PencilIcon = createIcon(path, "PencilIcon");

export default PencilIcon;
