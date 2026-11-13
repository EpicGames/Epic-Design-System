"use client";

import React, { useState, useEffect } from "react";
import StackedSquaresIcon from "@epicgames/eds-react/icons/StackedSquaresIcon";
import CheckIcon from "@epicgames/eds-react/icons/CheckIcon";
import { Tooltip } from "../Tooltip";
import { IconButton } from "../IconButton";
import type { DevConsole } from "../internal/devConsole";

export type CopyableAdornmentProps = {
  copyLabel?: string;
  copiedLabel?: string;
  stringValue: string;
  logger: DevConsole;
  resetInterval?: number;
};

export const CopyableAdornment: React.FC<CopyableAdornmentProps> = ({
  copyLabel = "",
  copiedLabel = "",
  stringValue,
  logger,
  resetInterval = 3000,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleOpen = () => {
    setShowTooltip(true);
  };

  const handleClose = () => {
    setShowTooltip(false);
  };

  const handleClick = async () => {
    handleOpen();

    try {
      await navigator.clipboard.writeText(stringValue);
      setIsCopied(true);
    } catch (error) {
      logger.error("%o", error);
    }
  };

  useEffect(() => {
    if (!isCopied) return;

    const timeoutId = setTimeout(() => setIsCopied(false), resetInterval);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [isCopied, resetInterval]);

  return (
    <Tooltip label={isCopied ? copiedLabel : copyLabel} open={showTooltip}>
      <IconButton
        aria-label={isCopied ? copiedLabel : copyLabel}
        variant="ghost"
        size="sm"
        icon={isCopied ? <CheckIcon /> : <StackedSquaresIcon />}
        onClick={() => {
          void handleClick();
        }}
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        onFocus={handleOpen}
        onBlur={handleClose}
      />
    </Tooltip>
  );
};
