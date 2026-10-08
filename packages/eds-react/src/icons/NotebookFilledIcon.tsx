import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.25 21.75H6.5a2.25 2.25 0 0 1-2.25-2.25v-1.537l1.585-.792a.75.75 0 0 0-.67-1.342l-.915.457v-3.323l1.585-.792a.75.75 0 0 0-.67-1.342l-.915.457V7.963l1.585-.792a.75.75 0 0 0-.67-1.342l-.915.457V4.5A2.25 2.25 0 0 1 6.5 2.25h1.75zm8.25-19.5a2.25 2.25 0 0 1 2.25 2.25v15a2.25 2.25 0 0 1-2.25 2.25H9.75V2.25zM4.25 17.963l-.415.208a.75.75 0 0 1-.67-1.342l1.085-.543zm0-5-.415.208a.75.75 0 0 1-.67-1.342l1.085-.543zm0-5-.415.208a.75.75 0 0 1-.67-1.342l1.085-.543z"
  />
);

export const NotebookFilledIcon = createIcon(path, "NotebookFilledIcon");

export default NotebookFilledIcon;
