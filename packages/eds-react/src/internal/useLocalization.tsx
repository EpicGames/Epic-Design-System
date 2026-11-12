"use client";
import React from "react";
import { EDSContext } from "../EDSProvider/EDSContext";
import { DevConsole } from "./devConsole";

const logger = new DevConsole();
import { type Localization, localizationConfig } from "./localizationConfig";

/** Pulls shared localization string from `EDSProvider` */
export const useLocalization: <Component extends keyof Localization, Props>(
  componentName: Component,
  props: Props
) => Localization[Component] = function useLocalization<
  Component extends keyof Localization,
  Props,
>(componentName: Component, props: Props) {
  const localization =
    React.useContext(EDSContext)?.localization[componentName];
  const labels: Partial<Localization[Component]> = React.useMemo(() => {
    const { all: allLabelKeys, required: requiredLabelkeys } =
      localizationConfig[componentName];
    const labelProps = Object.fromEntries(
      allLabelKeys
        // @ts-ignore
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        .map(prop => [prop, props[prop]])
        .filter(([, val]) => val !== undefined)
    ) as Partial<Localization[Component]>;
    const labels = {
      ...(localization || {}),
      ...labelProps, // Add component props to override the global strings.
    };
    const missingLabels = requiredLabelkeys.filter(
      // @ts-ignore
      key => labels[key] === undefined
    );
    if (missingLabels.length) {
      logger.setName(componentName); // Change logger name for this specific component for correct output.
      logger.error(
        `Please provide localization for \`${missingLabels.join("` and ")}\` via props or \`EDSProvider\`.`
      );
    }
    return labels;
  }, [componentName, localization, props]);
  return labels;
};
