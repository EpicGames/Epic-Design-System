import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.13 2.552a2.25 2.25 0 0 1 2.62 2.219v11.511c.004 1.252-1.093 2.452-2.716 2.842-1.883.453-3.762-.354-4.194-1.803-.433-1.45.743-2.992 2.627-3.445 1.002-.24 2.002-.122 2.784.257V7.886l-10.5 1.75v8.137l-.002.03c-.007 1.244-1.1 2.433-2.715 2.821-1.884.453-3.762-.354-4.194-1.803-.433-1.45.743-2.992 2.627-3.445 1.002-.24 2.002-.122 2.784.257V6.271c0-1.1.795-2.038 1.88-2.219zm.248 1.48-9 1.5a.75.75 0 0 0-.627.739v1.844l10.5-1.75V4.77a.75.75 0 0 0-.873-.74"
  />
);

export const MusicNoteFilledIcon = createIcon(path, "MusicNoteFilledIcon");

export default MusicNoteFilledIcon;
