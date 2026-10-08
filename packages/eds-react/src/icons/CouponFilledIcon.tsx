import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M22 5.25a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75 2.25 2.25 0 0 0 0 4.5.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75H2a.75.75 0 0 1-.75-.75v-3a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 0 0-4.5.75.75 0 0 1-.75-.75V6A.75.75 0 0 1 2 5.25zm-13 9.5a.75.75 0 0 0-.75.75v1a.75.75 0 0 0 1.5 0v-1a.75.75 0 0 0-.75-.75m0-4a.75.75 0 0 0-.75.75v1a.75.75 0 0 0 1.5 0v-1a.75.75 0 0 0-.75-.75m0-4a.75.75 0 0 0-.75.75v1a.75.75 0 0 0 1.5 0v-1A.75.75 0 0 0 9 6.75"
  />
);

export const CouponFilledIcon = createIcon(path, "CouponFilledIcon");

export default CouponFilledIcon;
