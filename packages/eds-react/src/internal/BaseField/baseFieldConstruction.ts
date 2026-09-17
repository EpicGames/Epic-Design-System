import { descriptionRow, flex, labelRow, subgrid } from "./BaseField.css";

export type BaseFieldLabelRowVariants = {
  /** @default false */
  inline?: boolean;
};

/**
 * @internal
 *
 * `flex` and `subgrid` are mutually exclusive: a field root carries one or the
 * other. Only the `subgrid` variant makes `labelRow` and `descriptionRow`
 * load-bearing, since their rules are scoped to a `subgrid` ancestor.
 */
export const baseFieldConstruction = {
  /** Default layout — a flex column with the field's vertical gap. */
  flex,
  /** Grid layout, so sibling fields align their label, field, and description rows. */
  subgrid,
  /** The label + character-counter row above the field. */
  labelRow: ({ inline = false }: BaseFieldLabelRowVariants = {}) =>
    labelRow({ inline }),
  /** The helper-text / character-counter row below the field. */
  descriptionRow,
};
