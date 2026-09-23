import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.875 2.291a9.75 9.75 0 0 1 8.834 8.834H21c-5.454 0-9.875 4.421-9.875 9.875v.708a9.75 9.75 0 0 1-8.834-8.833H3c5.454 0 9.875-4.421 9.875-9.875zm8.834 10.584a9.75 9.75 0 0 1-8.834 8.833V21A8.125 8.125 0 0 1 21 12.875zM11.125 3A8.125 8.125 0 0 1 3 11.125h-.709a9.75 9.75 0 0 1 8.834-8.834z"
  />
);

export const BallFilledIcon = createIcon(path, "BallFilledIcon");

export default BallFilledIcon;
