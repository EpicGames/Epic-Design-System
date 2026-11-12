import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 0 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m6.967 10.15-4.761 4.762-.647 2.586 2.586-.647 4.762-4.762 1.061 1.061-4.909 4.91a.75.75 0 0 1-.349.197l-4 1a.75.75 0 0 1-.909-.91l1-4 .032-.096a.8.8 0 0 1 .166-.252l4.909-4.91zm7.118-9.237a2.75 2.75 0 0 1 3.888 0l.172.172a2.75 2.75 0 0 1 0 3.888L15.62 12.44l-1.062-1.062L15.938 10l-1.94-1.94-1.379 1.379-1.06-1.06zm2.828 1.06a1.25 1.25 0 0 0-1.768 0L15.06 7 17 8.94l2.556-2.556a1.25 1.25 0 0 0 0-1.768z"
  />
);

export const PencilSlashIcon = createIcon(path, "PencilSlashIcon");

export default PencilSlashIcon;
