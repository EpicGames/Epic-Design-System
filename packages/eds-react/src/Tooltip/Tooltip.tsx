"use client";

import { cx } from "classix";
import React from "react";
import * as BaseTooltip from "@radix-ui/react-tooltip";
import { useThemeClass } from "../EDSProvider";
import type { Props } from "../internal/htmlProps";
import { dimension_px_4, dimension_px_6 } from "../internal/tokenValues.css";
import { tooltipOwnClasses } from "./tooltipConstruction";

export type TooltipProps = Props<
  "div",
  {
    /** The trigger of the tooltip. */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    children: React.ReactElement<any>;
    /** The content of the tooltip. */
    label: React.ReactNode;
    /**
     * The preferred side of the trigger to render against when open. Will be reversed when collisions occur.
     * @default "top"
     */
    side?: "top" | "right" | "bottom" | "left";
    /**
     * The preferred alignment against the trigger. May change when collisions occur.
     * @default "center"
     */
    align?: "start" | "center" | "end";
    /** Disable tooltip. When set to true, do not show tooltip on hover over the trigger. */
    disabled?: boolean;
    /** The current state of the tooltip in controlled mode. */
    open?: boolean;
    /** Event handler called when the open state of the tooltip changes. */
    onOpenChange?: BaseTooltip.TooltipProps["onOpenChange"];
    /**
     * The duration from when the pointer enters the trigger until the tooltip gets opened. Not supported in controlled mode yet.
     * @default 300
     */
    delayDuration?: number;
    /**
     * Container element in which the overlay portal will be placed.
     * @default document.body
     */
    portalContainer?: HTMLElement | null | undefined;
    /**
     * How much time a user has to enter another trigger without incurring a delay again. Not supported in controlled mode yet.
     * @default 300
     */
    skipDelayDuration?: number;
  }
>;

export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  function Tooltip(
    {
      children,
      className,
      label,
      side = "top",
      align = "center",
      disabled = false,
      open,
      portalContainer,
      delayDuration = 300,
      skipDelayDuration = 300,
      onOpenChange,
      ...props
    },
    ref
  ) {
    const themeClass = useThemeClass();
    return disabled ? (
      children
    ) : (
      <BaseTooltip.Provider
        delayDuration={delayDuration}
        skipDelayDuration={skipDelayDuration}
      >
        <BaseTooltip.Root open={open} onOpenChange={onOpenChange}>
          <BaseTooltip.Trigger asChild data-tooltip-trigger>
            {children}
          </BaseTooltip.Trigger>
          <BaseTooltip.Portal container={portalContainer}>
            <BaseTooltip.Content
              {...props}
              data-prevent-modal-close={true}
              className={cx(tooltipOwnClasses.content, themeClass, className)}
              side={side}
              ref={ref}
              align={align}
              sideOffset={parseInt(dimension_px_4)} // Should be rem but Radix only supports pixels for sideOffset.
              arrowPadding={parseInt(dimension_px_6)} // Should be rem but Radix only supports pixels for arrowPadding.
            >
              {label}
              <BaseTooltip.Arrow className={tooltipOwnClasses.arrow} />
            </BaseTooltip.Content>
          </BaseTooltip.Portal>
        </BaseTooltip.Root>
      </BaseTooltip.Provider>
    );
  }
);

export default Tooltip;
