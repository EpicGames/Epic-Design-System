"use client";

import React from "react";
import { Stack } from "../Stack";
import { type Icon } from "../Icon";
import { Text } from "../Text";
import { type ButtonProps, Button } from "../Button";
import {
  IconIllustration,
  type IconIllustrationProps,
} from "../IconIllustration";
import { ProgressIndicator } from "../ProgressIndicator";
import { themeVars } from "../theme/themeVars.css";
import * as styles from "./Table.css";

export type TableMessageProps = {
  /** The message icon. Pass the component instead of `JSX`. */
  icon?: typeof Icon;
  /** Props for the icon wrapper. */
  iconIllustrationProps?: Omit<IconIllustrationProps, "icon" | "size">;
  /** The message title. */
  title?: React.ReactNode;
  /** The message description. */
  description?: React.ReactNode;
  /** The message button. Pass the `label` property as `Button` children.  */
  button?: Omit<
    ButtonProps,
    "children" | "variant" | "size" | "loading" | "loadingLabel"
  > & {
    label: string;
  };
  /** Displays a circular indeterminate progress indicator. */
  loading?: boolean;
  /** ARIA label for loading indicator. */
  loadingLabel?: string;
};

/**
 * @beta
 */
export const TableMessage: React.FC<TableMessageProps> = props => {
  const {
    icon: Icon,
    iconIllustrationProps,
    title,
    description,
    loading,
    loadingLabel,
    button,
  } = props;

  const { label: buttonlabel, ...buttonProps } = button || {};

  return (
    <Stack direction="column" align="center" gap={16}>
      {loading ? (
        <Stack
          align="center"
          justify="center"
          className={styles.emptyMessageLoadingIndicatorContainer}
        >
          <ProgressIndicator aria-label={loadingLabel} variant="circular" />
        </Stack>
      ) : (
        Icon && (
          <IconIllustration
            _sizeVar={themeVars.table.icon.infobox}
            {...iconIllustrationProps}
            icon={<Icon />}
          />
        )
      )}
      <Stack direction="column" align="center" gap={4}>
        {title && <Text variant="headingMD">{title}</Text>}
        {description && (
          <Text
            variant="paragraphMD"
            color="secondary"
            className={styles.emptyMessageDescription}
          >
            {description}
          </Text>
        )}
      </Stack>
      {buttonlabel && (
        <Button
          {...buttonProps}
          size="lg"
          variant="solid"
          loading={undefined}
          loadingLabel={undefined}
        >
          {buttonlabel}
        </Button>
      )}
    </Stack>
  );
};
