import React from "react";
import { cx } from "classix";
import type { PolymorphicProps } from "../internal/htmlProps";
import { themeVars } from "../theme/themeVars.css";
import { statusClasses } from "./Status.css";
import type { Variants } from "./Status.css";

const _defaultElement = "span";

export type StatusProps<C extends React.ElementType = typeof _defaultElement> =
  PolymorphicProps<C, Variants>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Status: <C extends React.ElementType = typeof _defaultElement>(
  props: StatusProps<C>
) => React.ReactElement | null = React.forwardRef(function Status<
  C extends React.ElementType = typeof _defaultElement,
>(
  { as, size = "md", status = "online", className, ...props }: StatusProps<C>,
  ref: typeof props.ref
) {
  const Component = as || _defaultElement;
  const renderStatusIcon = () => {
    switch (status) {
      case "online":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
            viewBox="0 0 10 10"
            fill="none"
          >
            <circle
              cx="5"
              cy="5"
              r="5"
              fill={themeVars.color.palette.green[400]}
            />
          </svg>
        );
      case "offline":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
            viewBox="0 0 10 10"
            fill="none"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5 0C7.76142 0 10 2.23858 10 5C10 7.76142 7.76142 10 5 10C2.23858 10 0 7.76142 0 5C0 2.23858 2.23858 0 5 0ZM5 2C3.34315 2 2 3.34315 2 5C2 6.65685 3.34315 8 5 8C6.65685 8 8 6.65685 8 5C8 3.34315 6.65685 2 5 2Z"
              fill={themeVars.color.transparent.light["035"]}
            />
          </svg>
        );
      case "dnd":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
            viewBox="0 0 10 10"
            fill="none"
          >
            <path
              d="M5 0C7.76142 0 10 2.23858 10 5C10 7.76142 7.76142 10 5 10C2.23858 10 0 7.76142 0 5C0 2.23858 2.23858 0 5 0ZM2.8125 4.0625C2.29473 4.0625 1.875 4.48223 1.875 5C1.875 5.51777 2.29473 5.9375 2.8125 5.9375H7.1875C7.70527 5.9375 8.125 5.51777 8.125 5C8.125 4.48223 7.70527 4.0625 7.1875 4.0625H2.8125Z"
              fill={themeVars.color.palette.red[400]}
            />
          </svg>
        );
      case "away":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
            viewBox="0 0 10 10"
            fill="none"
          >
            <path
              d="M3.47927 0C3.24144 0.582784 3.10959 1.22016 3.10959 1.88847C3.10959 4.65106 5.34923 6.89058 8.11196 6.89058C8.7802 6.89058 9.41726 6.75814 10 6.52038C9.31025 8.54396 7.39471 10 5.13758 10C2.30017 10 0 7.69995 0 4.8627C0 2.6058 1.45575 0.689805 3.47927 0Z"
              fill={themeVars.color.palette.yellow[400]}
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <Component
      role="status"
      {...props}
      className={cx(statusClasses({ size }), className)}
      ref={ref}
    >
      {renderStatusIcon()}
    </Component>
  );
});
