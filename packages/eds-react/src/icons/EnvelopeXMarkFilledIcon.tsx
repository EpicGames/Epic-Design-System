import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M21.75 18.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V9.433l.375.216.01.006 8.272 4.596c.68.377 1.506.377 2.186 0l8.271-4.596.011-.006.375-.216zM16.5 2.25a2.25 2.25 0 0 1 2.25 2.25v4.892l-6.386 3.548a.75.75 0 0 1-.728 0L4.095 8.75l1.155.642V4.5A2.25 2.25 0 0 1 7.5 2.25zm-2.22 2.47a.75.75 0 0 0-1.06 0L12 5.94l-1.22-1.22a.75.75 0 0 0-1.06 1.06L10.94 7 9.72 8.22a.75.75 0 0 0 1.06 1.06L12 8.06l1.22 1.22a.75.75 0 0 0 1.06-1.06L13.06 7l1.22-1.22a.75.75 0 0 0 0-1.06"
  />
);

export const EnvelopeXMarkFilledIcon = createIcon(
  path,
  "EnvelopeXMarkFilledIcon"
);

export default EnvelopeXMarkFilledIcon;
