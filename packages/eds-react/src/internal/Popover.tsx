"use client";

import { cx } from "classix";
import React from "react";
import { Popover as MenuPopover } from "react-aria-components";
import { remToPx } from "../internal/remToPx";
import { useThemeClass, useDensityMode } from "../EDSProvider";
import { useModalPortalContainer } from "./ModalPortalContext";
import * as styles from "./Popover.css";
import {
  input_gap_vertical_ld,
  input_gap_vertical_hd,
} from "./tokenValues.css";

export const Internal_Popover = ({
  className,
  UNSTABLE_portalContainer,
  ...rootProps
}: React.ComponentProps<typeof MenuPopover>) => {
  const themeClass = useThemeClass();
  const densityMode = useDensityMode();
  // When rendered inside a Modal, portal the popover into the Modal's
  // portal container so that react-aria's `inert`-marking of document.body
  // siblings does not make this popover non-interactive. When no Modal
  // ancestor exists, `useModalPortalContainer()` returns null and react-
  // aria-components falls back to its default (`document.body`).
  //
  // Caller-supplied `UNSTABLE_portalContainer` wins over the modal context
  // so callers like `Menu` can still pass an explicit target. The prop is
  // destructured out of `rootProps` to avoid the spread overriding the
  // merged value with `undefined` when callers forward a missing portal
  // container (e.g. `Menu.tsx` always forwards `UNSTABLE_portalContainer`
  // regardless of whether the caller of `Menu` set it).
  const modalPortalContainer = useModalPortalContainer();
  const input_gap_vertical =
    densityMode === "high" ? input_gap_vertical_hd : input_gap_vertical_ld;

  return (
    <MenuPopover
      {...rootProps}
      className={cx(styles.popover, themeClass, className as string)}
      offset={remToPx(input_gap_vertical)}
      UNSTABLE_portalContainer={
        UNSTABLE_portalContainer ?? modalPortalContainer ?? undefined
      }
    />
  );
};
