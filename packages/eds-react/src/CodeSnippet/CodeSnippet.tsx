"use client";

import React, { useEffect, useState } from "react";
import { cx } from "classix";
import {
  PrismLight as SyntaxHighlighter,
  type SyntaxHighlighterProps,
} from "react-syntax-highlighter";

import StackedSquaresIcon from "@epicgames/eds-react/icons/StackedSquaresIcon";
import CheckIcon from "@epicgames/eds-react/icons/CheckIcon";
import { type Props } from "../internal/htmlProps";
import { useLocalization } from "../internal/useLocalization";
import { useCopyToClipboard } from "../internal/useCopyToClipboard";
import { IconButton } from "../IconButton";
import { Tooltip } from "../Tooltip";
import { DevConsole } from "../internal/devConsole";
import * as styles from "./CodeSnippet.css";
import { type CodeSnippetLanguagePack } from "./languages/types";

const logger = new DevConsole("CodeSnippet");

export type CodeSnippetProps = Props<
  "div",
  {
    /**
     * The language pack for syntax highlighting. Import it from `@epicgames/eds-react/CodeSnippet/languages/{language}`.
     * Leave empty for plain text.
     */
    language?: CodeSnippetLanguagePack;
    /** Code string. */
    children: string;
    /** Custom props for the highlighter. */
    syntaxHighlighterProps?: Omit<
      SyntaxHighlighterProps,
      "children" | "language"
    >;
    /** Label for tooltip when copy button is shown. */
    copyLabel?: string;
    /** Label for tooltip after successful copy. */
    copiedLabel?: string;
  }
>;

export const CodeSnippet = React.forwardRef<HTMLDivElement, CodeSnippetProps>(
  function CodeSnippet(props: CodeSnippetProps, ref: typeof props.ref) {
    const {
      children,
      className,
      language,
      syntaxHighlighterProps,
      copyLabel: _copyLabel, // Exclude from rootProps.
      copiedLabel: _copiedLabel, // Exclude from rootProps.
      ...rootProps
    } = props;

    const { copyLabel = "", copiedLabel = "" } = useLocalization(
      "CodeSnippet",
      props
    );
    const [copyTooltipLabel, setCopyTooltipLabel] = useState<string>(copyLabel);
    const [languageName, setLanguageName] = useState<string | undefined>(
      undefined
    );

    const code = children.trim();

    const [showTooltip, setShowTooltip] = useState(false);
    const [copy, isCopied] = useCopyToClipboard(3000);

    const handleTooltipOpen = () => {
      setCopyTooltipLabel(isCopied ? copiedLabel : copyLabel);
      setShowTooltip(true);
    };

    const handleTooltipClose = () => {
      setShowTooltip(false);
    };

    useEffect(() => {
      setCopyTooltipLabel(isCopied ? copiedLabel : copyLabel);
    }, [isCopied, copyLabel, copiedLabel]);

    useEffect(() => {
      if (language) {
        try {
          const { displayName } = language;
          setLanguageName(displayName);
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          SyntaxHighlighter.registerLanguage(displayName, language as any);
        } catch (e) {
          logger.error("Error while registering the language", e);
        }
      }
    }, [language]);

    return (
      <div className={cx(styles.root, className)} ref={ref} {...rootProps}>
        <SyntaxHighlighter
          language={languageName}
          className={styles.syntaxHighlighter}
          wrapLongLines
          {...syntaxHighlighterProps}
          style={
            // Empty hljs theme added as a workaround to not apply default background color with inline styles because it would override our style.
            // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
            syntaxHighlighterProps ? syntaxHighlighterProps.style : { hljs: {} }
          }
        >
          {code}
        </SyntaxHighlighter>
        {copyLabel && copiedLabel && (
          <Tooltip label={copyTooltipLabel} open={showTooltip}>
            <IconButton
              size="sm"
              icon={isCopied ? <CheckIcon /> : <StackedSquaresIcon />}
              className={styles.copyButton}
              onClick={() => {
                void copy(code);
              }}
              onMouseEnter={handleTooltipOpen}
              onMouseLeave={handleTooltipClose}
              onFocus={handleTooltipOpen}
              onBlur={handleTooltipClose}
            />
          </Tooltip>
        )}
      </div>
    );
  }
);
