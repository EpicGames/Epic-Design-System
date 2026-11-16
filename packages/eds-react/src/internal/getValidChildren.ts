import React from "react";
import flattenChildren from "react-keyed-flatten-children";

export const getValidChildren = <T>(
  children: React.ReactNode,
  flat = false
): React.ReactElement<T>[] => {
  const flatChildren = flat
    ? flattenChildren(children)
    : React.Children.toArray(children);
  const validChildren = flatChildren.filter(child =>
    React.isValidElement(child)
  );

  return validChildren as React.ReactElement<T>[];
};
