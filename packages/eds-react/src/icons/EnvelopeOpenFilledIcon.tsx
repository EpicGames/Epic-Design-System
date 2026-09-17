import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.752 2.93a2.25 2.25 0 0 1 2.496 0l8.168 5.446.03.022.023.017a.8.8 0 0 1 .145.157l.022.034q.028.045.05.094l.012.03q.02.051.032.106l.006.034a1 1 0 0 1 .014.13v9.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V9q0-.066.013-.13l.006-.034.006-.03.03-.091.007-.015a1 1 0 0 1 .051-.094l.022-.034a.8.8 0 0 1 .145-.157l.023-.017.031-.022zm1.664 1.249a.75.75 0 0 0-.832 0L4.438 8.94 12 13.14l7.56-4.2z"
  />
);

export const EnvelopeOpenFilledIcon = createIcon(
  path,
  "EnvelopeOpenFilledIcon"
);

export default EnvelopeOpenFilledIcon;
