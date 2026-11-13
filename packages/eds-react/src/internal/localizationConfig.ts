import { isServer } from "./server";

export const localizationConfig = {
  Avatar: {
    all: ["badgeLabel", "statusLabel"],
    required: [],
  },
  AlertBanner: {
    all: ["closeLabel"],
    required: [],
  },
  AlertInline: {
    all: ["closeLabel"],
    required: [],
  },
  ComboboxAsync: {
    all: [
      "clearLabel",
      "createOptionLabel",
      "loadErrorLabel",
      "loadingLabel",
      "noOptionsLabel",
      "removeLabel",
    ],
    required: ["loadingLabel", "loadErrorLabel", "noOptionsLabel"],
  },
  Button: {
    all: ["loadingLabel"],
    required: [],
  },
  Card: {
    all: ["loadingLabel"],
    required: [],
  },
  CodeSnippet: {
    all: ["copyLabel", "copiedLabel"],
    required: ["copyLabel", "copiedLabel"],
  },
  ComboBox: {
    all: ["noOptionsLabel", "removeLabel", "clearLabel", "createOptionLabel"],
    required: [],
  },
  Counter: {
    all: ["dotLabel"],
    required: [],
  },
  DateField: {
    all: [
      "calendarButtonLabel",
      "previousMonthLabel",
      "nextMonthLabel",
      "firstDayOfWeek",
      "selectedDateLabel",
    ],
    required: [],
  },
  IconButton: {
    all: ["loadingLabel"],
    required: [],
  },
  InlineSelect: {
    all: ["punctuationMark"],
    required: [],
  },
  Link: {
    all: ["externalLabel"],
    required: [],
  },
  Modal: {
    all: ["closeLabel"],
    required: [],
  },
  SearchInput: {
    all: ["clearLabel"],
    required: ["clearLabel"],
  },
  Snackbar: {
    all: ["closeLabel"],
    required: [],
  },
  Stepper: {
    all: ["completedLabel", "errorLabel"],
    required: ["completedLabel"],
  },
  NumberStepper: {
    all: ["decrementLabel", "incrementLabel"],
    required: ["decrementLabel", "incrementLabel"],
  },
  Table: {
    // TODO(v4): Make `scrollRegionLabel` required once the scroll region is
    // default behaviour.
    all: ["scrollRegionLabel"],
    required: [],
  },
  TableBody: {
    all: ["loadingLabel"],
    required: [],
  },
  TextField: {
    all: [
      "copyLabel",
      "copiedLabel",
      "showableLabel",
      "clearLabel",
      "charactersLeftLabel",
      "charactersExceededLabel",
    ],
    required: [],
  },
  Toggle: {
    all: ["removeLabel"],
    required: [],
  },
  ToggleGroup: {
    all: ["removeLabel"],
    required: [],
  },
  Pagination: {
    all: ["nextPageLabel", "prevPageLabel", "goToPageLabel"],
    required: ["nextPageLabel", "prevPageLabel", "goToPageLabel"],
  },
  SideNavTreeItem: {
    all: ["submenuLabel"],
    required: [],
  },
} as const;

export type LocalizationConfig = typeof localizationConfig;

type LabelKeys<Component extends keyof LocalizationConfig> =
  LocalizationConfig[Component]["all"];

export type LocalizationProp = {
  [Component in keyof LocalizationConfig]?: {
    [LabelKey in LabelKeys<Component>[number]]?: string;
  };
};

export type Localization = {
  [Component in keyof LocalizationConfig]: {
    [LabelKey in LabelKeys<Component>[number]]?: string;
  };
};

const defaultLanguage = "en-US";
export const browserLanguage = isServer()
  ? defaultLanguage
  : navigator.language || defaultLanguage;
