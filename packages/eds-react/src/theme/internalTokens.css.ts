import tokensLowDensity from "@epicgames/eds-tokens/low-density/tokens";
import tokensHighDensity from "@epicgames/eds-tokens/high-density/tokens";

const tokens = {
  lowDensity: {
    control: {
      ...tokensLowDensity.control,
      label: {
        ...tokensLowDensity.control.label,
        minHeight: "1.25rem",
      },
    },
  },
  highDensity: {
    control: {
      ...tokensHighDensity.control,
      label: {
        ...tokensHighDensity.control.label,
        minHeight: "1rem",
      },
    },
  },
};

export default tokens;
