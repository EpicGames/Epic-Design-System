import type React from "react";

export type CommonProps<T> = {
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<T>;
};
