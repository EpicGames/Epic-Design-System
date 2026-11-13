import type { ComboBoxProps } from "../ComboBox.types";
import { remToPx } from "../../../internal/remToPx";
import {
  control_boundingBox_area_square_md_ld,
  control_boundingBox_area_square_md_hd,
  selection_area_child_ld,
  selection_area_child_hd,
  selection_PaddingTopBottom_Child_ld,
  selection_PaddingTopBottom_Child_hd,
} from "../../../internal/tokenValues.css";

const heights = {
  ld: {
    multiSelect: {
      lg: 0,
      md: 0,
      sm: 0,
    },
    singleSelect: {
      lg: 0,
      md: 0,
      sm: 0,
    },
  },
  hd: {
    multiSelect: {
      lg: 0,
      md: 0,
      sm: 0,
    },
    singleSelect: {
      lg: 0,
      md: 0,
      sm: 0,
    },
  },
};

const generateHeights = () => {
  const checkBoxContainerHeightLd = remToPx(
    control_boundingBox_area_square_md_ld
  );
  const checkBoxContainerHeightHd = remToPx(
    control_boundingBox_area_square_md_hd
  );

  const paddingsLd = {
    lg: remToPx(selection_PaddingTopBottom_Child_ld["2xlNext"]) * 2,
    md: remToPx(selection_PaddingTopBottom_Child_ld["xlNext"]) * 2,
    sm: remToPx(selection_PaddingTopBottom_Child_ld.lg) * 2,
  };
  const paddingsHd = {
    lg: remToPx(selection_PaddingTopBottom_Child_hd["2xlNext"]) * 2,
    md: remToPx(selection_PaddingTopBottom_Child_hd["xlNext"]) * 2,
    sm: remToPx(selection_PaddingTopBottom_Child_hd.lg) * 2,
  };

  const minHeightsLd = {
    lg: remToPx(selection_area_child_ld["2xl"]),
    md: remToPx(selection_area_child_ld.xl),
    sm: remToPx(selection_area_child_ld.lg),
  };
  const minHeightsHd = {
    lg: remToPx(selection_area_child_hd["2xl"]),
    md: remToPx(selection_area_child_hd.xl),
    sm: remToPx(selection_area_child_hd.lg),
  };

  for (const size of Object.keys(minHeightsLd) as NonNullable<
    ComboBoxProps<number>["size"]
  >[]) {
    heights.ld.multiSelect[size] = Math.max(
      paddingsLd[size] + checkBoxContainerHeightLd,
      minHeightsLd[size]
    );
    heights.ld.singleSelect[size] = minHeightsLd[size];

    heights.hd.multiSelect[size] = Math.max(
      paddingsHd[size] + checkBoxContainerHeightHd,
      minHeightsHd[size]
    );
    heights.hd.singleSelect[size] = minHeightsHd[size];
  }
};

// Pre-generate all the heights for different variants so we don't have to recalculate them every time a list item is rendered.
generateHeights();

const estimateListItemHeight = ({
  size,
  multiple,
  densityMode,
}: {
  size: Exclude<ComboBoxProps<number>["size"], undefined>;
  multiple?: boolean;
  densityMode: "low" | "high" | null;
}) => {
  const density = densityMode === "high" ? "hd" : "ld";
  return heights[density][multiple ? "multiSelect" : "singleSelect"][size];
};

export default estimateListItemHeight;
