import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.69 2.25c.205 0 .41.031.606.094l4.801 1.528a1 1 0 0 1 .591.506l2.754 5.507a1 1 0 0 1-.652 1.418l-3.63.906L18 9.5v10.323c0 .568-.325 1.082-.867 1.25-.943.292-2.654.677-5.133.677s-4.19-.385-5.133-.677c-.543-.168-.867-.682-.867-1.25V9.5l-1.162 2.709-3.63-.906a1 1 0 0 1-.65-1.418L3.31 4.378c.121-.242.335-.424.592-.506l4.802-1.528q.295-.094.606-.094zM9.255 3.757l-.081.021-1.388.485A3.5 3.5 0 0 0 11.25 7.25h1.5a3.5 3.5 0 0 0 3.462-2.986l-1.387-.486-.081-.021-.084-.007H9.34z"
  />
);

export const TShirtFilledIcon = createIcon(path, "TShirtFilledIcon");

export default TShirtFilledIcon;
