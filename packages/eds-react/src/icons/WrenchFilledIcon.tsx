import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.5 2c.65 0 1.276.095 1.867.272.494.148.6.761.236 1.125L14.53 6.47a.75.75 0 0 0 0 1.06l1.94 1.94a.75.75 0 0 0 1.06 0l3.073-3.073c.364-.363.978-.257 1.126.236.177.591.271 1.218.271 1.867a6.5 6.5 0 0 1-8.638 6.138L7 21a2.829 2.829 0 0 1-4-4l6.362-6.361A6.5 6.5 0 0 1 15.5 2"
  />
);

export const WrenchFilledIcon = createIcon(path, "WrenchFilledIcon");

export default WrenchFilledIcon;
