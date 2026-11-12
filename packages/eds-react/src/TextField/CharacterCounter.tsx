"use client";

import React from "react";
import { cx } from "classix";
import { Text, type TextProps } from "../Text/Text";
import { VisuallyHidden } from "../base/VisuallyHidden";
import { characterCounterOwnClasses } from "./characterCounterConstruction";
import { CharacterCountContext } from "./CharacterCountContext";

type CharacterCounterProps = Omit<TextProps, "children" | "id" | "variant"> & {
  id: string; // Make `id` required
  disabled?: boolean;
  charactersLeftLabel?: string;
  charactersExceededLabel?: string;
  showCurrentCount?: boolean;
  divider?: string;
};

export const CharacterCounter = ({
  className,
  disabled,
  charactersLeftLabel,
  charactersExceededLabel,
  showCurrentCount = false,
  divider = "/",
  ...props
}: CharacterCounterProps) => {
  const { characterCount, characterLimit, screenReaderCount } =
    React.useContext(CharacterCountContext);
  if (characterLimit === undefined) return null;

  const exceeded = characterCount > characterLimit;
  const charactersLeftMessage = `${characterLimit - screenReaderCount} ${charactersLeftLabel}`;

  const simpleCounter = exceeded
    ? -(characterCount - characterLimit)
    : characterLimit - characterCount;

  return (
    <>
      <Text
        {...props}
        variant="uiSM"
        className={cx(
          characterCounterOwnClasses.root({ disabled, exceeded }),
          className
        )}
        color="secondary"
        aria-hidden="true"
      >
        {showCurrentCount ? (
          <>
            <span>{characterCount}</span>
            <span className={characterCounterOwnClasses.divider}>
              {divider}
            </span>
            <span>{characterLimit}</span>
          </>
        ) : (
          simpleCounter
        )}
      </Text>
      <VisuallyHidden as="span" aria-live="polite">
        {exceeded ? charactersExceededLabel : charactersLeftMessage}
      </VisuallyHidden>
    </>
  );
};
