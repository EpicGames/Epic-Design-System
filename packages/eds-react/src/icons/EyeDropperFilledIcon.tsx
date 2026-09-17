import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.5 3.5a2.829 2.829 0 0 1 4 4L18 10l.586.586a2 2 0 0 1 0 2.828l-.172.172a2 2 0 0 1-2.828 0l-.556-.556-7.5 7.5a.75.75 0 0 1-.348.198l-4 1a.75.75 0 0 1-.91-.91l1-4 .032-.096a.8.8 0 0 1 .166-.252l7.5-7.5-.556-.556a2 2 0 0 1 0-2.828l.172-.172a2 2 0 0 1 2.828 0L14 6zM4.677 17.383l-.647 2.586 2.586-.647 7.353-7.353-1.94-1.94z"
  />
);

export const EyeDropperFilledIcon = createIcon(path, "EyeDropperFilledIcon");

export default EyeDropperFilledIcon;
