import React from "react";
import type { Props } from "../internal/htmlProps";
import { gradients, type GradientKey } from "./GradientFill.css";

export type GradientFillProps = Props<
  "linearGradient",
  { color?: GradientKey }
>;

export const GradientFill = ({
  color = "blue",
  ...props
}: GradientFillProps) => (
  <linearGradient {...props}>
    {Object.entries(gradients[color].stops).map(([offset, color], index) => (
      <stop key={`${offset}-${index}`} offset={offset} stopColor={color} />
    ))}
  </linearGradient>
);
