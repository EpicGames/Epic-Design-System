/** Shared configuration for the remaining-character counter. */
export type CharacterCounterOwnProps = {
  /** Identifier of the visual counter. */
  id: string;
  /** Display the counter in its disabled state. */
  disabled?: boolean;
  /** Localized label following the remaining character count. */
  charactersLeftLabel?: string;
  /** Localized announcement when the character limit is exceeded. */
  charactersExceededLabel?: string;
};
