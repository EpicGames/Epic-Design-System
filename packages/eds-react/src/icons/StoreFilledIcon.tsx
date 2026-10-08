import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.75 18.5a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-5.469c.46.23.966.38 1.5.44v3.779h14.5v-3.78a4.5 4.5 0 0 0 1.5-.439zM18 3.25c.756 0 1.373.36 1.84.824.463.459.822 1.055 1.093 1.649.536 1.174.817 2.53.817 3.277a3 3 0 0 1-3 3 3 3 0 0 1-2.25-1.02 2.99 2.99 0 0 1-4.5 0 2.99 2.99 0 0 1-4.5 0A3 3 0 0 1 5.25 12a3 3 0 0 1-3-3c0-.747.281-2.103.817-3.277.271-.594.63-1.19 1.092-1.649C4.627 3.61 5.244 3.25 6 3.25z"
  />
);

export const StoreFilledIcon = createIcon(path, "StoreFilledIcon");

export default StoreFilledIcon;
