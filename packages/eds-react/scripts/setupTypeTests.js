// TODO(tests): Check type of actual component in addition to the props type.
// TODO(tests): Test that components inherit from CommonProps (or PolymorphicProps), instead of duplicating the common props

import fs from "fs";

const components = fs
  .readdirSync("src")
  .filter(filename => filename.match(/^[A-Z]\w+$/));

// Components that don't require generic parameters
const nonGenericComponents = [
  "Accordion",
  "AccordionGroup",
  "Breadcrumbs",
  "Checkbox",
  "CodeSnippet",
  "DateField",
  "DateTimeField",
  "Dialog",
  "Divider",
  "HelperText",
  "Icon",
  "IconIllustration",
  "Menu",
  "Modal",
  "NumberStepper",
  "NumberStepperInput",
  "Pagination",
  "ProgressIndicator",
  "Radio",
  "RadioGroup",
  "SearchInput",
  "Segment",
  "Slider",
  "Snackbar",
  "Stepper",
  "Switch",
  "Tab",
  "Table",
  "Tabs",
  "Tag",
  "TextField",
  "TimeField",
  "Toggle",
  "ToggleGroup",
  "Tooltip",
];

// By default <"div"> is used so specify other args here
const genericArgsForComponents = {
  ComboboxAsync: "<number, true>",
  ComboBox: "<number, true>",
  Select: "<number, true>",
};

const polymorphicComponents = [
  "ActionIconButton",
  "Avatar",
  "Button",
  "IconButton",
  "Link",
  "Stack",
  "Tab",
  "Tag",
  "Text",
];

const providerComponents = ["EDSProvider"];

// By default HTMLDivElement is used so specify other ref types here
const refElementTypes = {
  Breadcrumbs: "HTMLElement",
  Icon: "SVGSVGElement",
  Segment: "HTMLButtonElement",
  Snackbar: "HTMLLIElement",
  Stepper: "HTMLOListElement",
  Table: "HTMLTableElement",
  Tag: "HTMLButtonElement",
  Toggle: "HTMLButtonElement",
};

const lines = [];
lines.push(`import React from "react";`);
lines.push(`import { expectType } from "tsd-lite";`);
lines.push(`const CustomLink = (_props: { to: string }) => null;`);

for (const component of components) {
  const requiresGenericArgs = !nonGenericComponents.includes(component);
  const genericArgs = requiresGenericArgs
    ? genericArgsForComponents[component] || `<"div">`
    : "";
  const propsType = `${component}Props${genericArgs}`;
  lines.push(`import type { ${component}Props } from "@epicgames/eds-react";`);

  if (!providerComponents.includes(component)) {
    lines.push(`expectType<string | undefined>(({} as ${propsType}).id);`);
    lines.push(
      `expectType<string | undefined>(({} as ${propsType}).className);`
    );
    lines.push(
      `expectType<React.CSSProperties | undefined>(({} as ${propsType}).style);`
    );

    if (polymorphicComponents.includes(component)) {
      lines.push(
        `expectType<string>(({} as ${component}Props<typeof CustomLink>)["to"]);`
      );
      lines.push(
        `expectType<((instance: HTMLDivElement | null) => void) | React.RefObject<HTMLDivElement> | null | undefined>(({} as ${component}Props<"div">)["ref"]);`
      );
      lines.push(`// @ts-expect-error - ${component}`);
      lines.push(`(({}) as ${component}Props)["to"];`);
    } else {
      const refElementType = refElementTypes[component] || "HTMLDivElement";
      lines.push(
        `expectType<((instance: ${refElementType} | null) => void) | React.RefObject<${refElementType}> | null | undefined>(({} as ${propsType})["ref"]);`
      );
    }
  }
}

// Uncomment for debugging:
// console.log(lines.join("\n"));

fs.writeFileSync("src/__tests__/typetest.ts", lines.join("\n"));

// Cleanup function that works on both Windows and Unix
process.on("exit", () => {
  try {
    fs.unlinkSync("src/__tests__/typetest.ts");
  } catch {
    // File might not exist or already deleted
  }
});
