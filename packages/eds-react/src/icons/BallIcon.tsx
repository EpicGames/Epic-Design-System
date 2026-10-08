import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m.715 1.532a9.744 9.744 0 0 1-8.933 8.933 8.25 8.25 0 0 0 7.502 7.502 9.746 9.746 0 0 1 8.933-8.933 8.25 8.25 0 0 0-7.502-7.502m7.496 9.006a8.25 8.25 0 0 0-7.423 7.423 8.25 8.25 0 0 0 7.423-7.423m-9-9a8.25 8.25 0 0 0-7.423 7.423 8.25 8.25 0 0 0 7.423-7.423"
  />
);

export const BallIcon = createIcon(path, "BallIcon");

export default BallIcon;
