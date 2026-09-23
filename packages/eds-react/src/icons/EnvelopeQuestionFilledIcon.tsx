import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5M18 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2M2.625 8.65l.01.005 8.272 4.596c.433.24.925.326 1.4.26A7.22 7.22 0 0 0 10.75 18c0 .604.075 1.19.214 1.75H4.5a2.25 2.25 0 0 1-2.25-2.25V8.433zM18 14.25a2.25 2.25 0 0 0-2.25 2.25.75.75 0 0 0 1.496.077l.008-.154a.75.75 0 1 1 .823.823l-.154.008a.75.75 0 0 0-.67.669L17.25 18v.5a.75.75 0 0 0 1.488.123A2.248 2.248 0 0 0 18 14.25m1.5-10a2.25 2.25 0 0 1 2.25 2.25v.2l-1.114.644-8.272 4.596a.75.75 0 0 1-.728 0L3.363 7.344 2.25 6.7v-.2A2.25 2.25 0 0 1 4.5 4.25zm2.25 7.544a7.2 7.2 0 0 0-4.182-1.03l3.796-2.109.011-.006.375-.216z"
  />
);

export const EnvelopeQuestionFilledIcon = createIcon(
  path,
  "EnvelopeQuestionFilledIcon"
);

export default EnvelopeQuestionFilledIcon;
