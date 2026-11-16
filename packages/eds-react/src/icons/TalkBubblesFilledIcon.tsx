import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.908 7.745c2.797.988 4.842 3.36 4.842 6.255 0 1.487-.553 2.85-1.467 3.952l.462 3.961a.75.75 0 0 1-1.169.706l-3.204-2.192A8.8 8.8 0 0 1 15 20.75c-2.39 0-4.585-.96-6.024-2.501L9 18.25c4.77 0 9.25-3.38 9.25-8.25 0-.794-.122-1.548-.342-2.255M9 3.25c4.168 0 7.75 2.918 7.75 6.75S13.168 16.75 9 16.75a8.8 8.8 0 0 1-2.373-.323l-3.203 2.192a.75.75 0 0 1-1.17-.706l.462-3.96C1.802 12.85 1.25 11.486 1.25 10c0-3.832 3.582-6.75 7.75-6.75"
  />
);

export const TalkBubblesFilledIcon = createIcon(path, "TalkBubblesFilledIcon");

export default TalkBubblesFilledIcon;
