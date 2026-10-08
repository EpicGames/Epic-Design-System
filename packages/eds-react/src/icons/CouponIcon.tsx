import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M22 5.25a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-.75.75 1.75 1.75 0 1 0 0 3.5.75.75 0 0 1 .75.75V18a.75.75 0 0 1-.75.75H2a.75.75 0 0 1-.75-.75v-3.5a.75.75 0 0 1 .75-.75 1.75 1.75 0 1 0 0-3.5.75.75 0 0 1-.75-.75V6A.75.75 0 0 1 2 5.25zM2.75 8.838a3.25 3.25 0 0 1 0 6.323v2.089h5.5V15.5a.75.75 0 0 1 1.5 0v1.75h11.5v-2.089a3.25 3.25 0 0 1 0-6.323V6.75H9.75V8.5a.75.75 0 0 1-1.5 0V6.75h-5.5zM9 10.75a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75"
  />
);

export const CouponIcon = createIcon(path, "CouponIcon");

export default CouponIcon;
