import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.206 17.2q.39.049.794.05h2.469l1.456.727.28 1.95A1.817 1.817 0 0 1 8.404 22c-.986 0-1.86-.637-2.162-1.576zM17.1 2.124a1.25 1.25 0 0 1 1.651 1.184V18.69a1.25 1.25 0 0 1-1.809 1.118L9.75 16.213V5.786l7.191-3.595zM8.25 15.75H6a4.75 4.75 0 0 1 0-9.5h2.25zm12-8.286a3.751 3.751 0 0 1 0 7.071z"
  />
);

export const BullhornFilledIcon = createIcon(path, "BullhornFilledIcon");

export default BullhornFilledIcon;
