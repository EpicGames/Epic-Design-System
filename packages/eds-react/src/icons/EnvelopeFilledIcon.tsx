import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M21.75 17.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V8.433l.375.216.01.006 8.272 4.596a2.25 2.25 0 0 0 2.186 0l8.271-4.596.011-.006.375-.216zM19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v.2l-1.114.644-8.272 4.596a.75.75 0 0 1-.728 0L3.363 7.344 2.25 6.7v-.2A2.25 2.25 0 0 1 4.5 4.25z"
  />
);

export const EnvelopeFilledIcon = createIcon(path, "EnvelopeFilledIcon");

export default EnvelopeFilledIcon;
