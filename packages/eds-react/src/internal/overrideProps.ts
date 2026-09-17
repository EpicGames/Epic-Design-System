import React from "react";

export const overrideProps = <T>(
  node: React.ReactNode,
  newProps: Partial<T>
) => (React.isValidElement(node) ? React.cloneElement(node, newProps) : node);
