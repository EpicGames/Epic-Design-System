import React from "react";
import { render, screen } from "@testing-library/react";
import { useDirection as useRadixDirection } from "@radix-ui/react-direction";
import { VisuallyHidden } from "../base/VisuallyHidden";
import { useLocalization } from "../internal/useLocalization";
import { useEDSDirection } from "../internal/direction";
import { EDSProvider } from "./EDSProvider";

const LocalizedLink: React.FC<{ externalLabel?: string }> = props => {
  const { externalLabel } = useLocalization("Link", props);
  return (
    <a href="/" target="_blank">
      Link
      <VisuallyHidden data-testid="external-label">
        {externalLabel}
      </VisuallyHidden>
    </a>
  );
};

const harness = {
  get externalLabel() {
    return screen.getByTestId("external-label");
  },
};

describe("useLocalization tests", () => {
  it("default label is used when no prop", () => {
    const defaultLabel = "test";
    render(
      <EDSProvider
        noI18nProvider={true}
        localization={{
          Link: {
            externalLabel: defaultLabel,
          },
        }}
      >
        <LocalizedLink />
      </EDSProvider>
    );
    expect(harness.externalLabel).toHaveTextContent(defaultLabel);
  });
  it("prop label overrides default label", () => {
    const defaultLabel = "test";
    const propLabel = "hello";
    render(
      <EDSProvider
        noI18nProvider={true}
        localization={{
          Link: {
            externalLabel: defaultLabel,
          },
        }}
      >
        <LocalizedLink externalLabel={propLabel} />
      </EDSProvider>
    );
    expect(harness.externalLabel).toHaveTextContent(propLabel);
  });
  it("prop label used when no default", () => {
    const propLabel = "test";
    render(
      <EDSProvider noI18nProvider={true}>
        <LocalizedLink externalLabel={propLabel} />
      </EDSProvider>
    );
    expect(harness.externalLabel).toHaveTextContent(propLabel);
  });
});

describe("EDSProvider direction", () => {
  const DirectionProbe = () => {
    const edsDir = useEDSDirection();
    const radixDir = useRadixDirection();
    return <span data-testid="probe">{`${edsDir}/${radixDir}`}</span>;
  };

  it("provides dir to both the EDS and the Radix direction context", () => {
    render(
      <EDSProvider dir="rtl" themeClass={null} noI18nProvider={true}>
        <DirectionProbe />
      </EDSProvider>
    );
    expect(screen.getByTestId("probe")).toHaveTextContent("rtl/rtl");
  });

  it("defaults to ltr without dir", () => {
    render(
      <EDSProvider themeClass={null} noI18nProvider={true}>
        <DirectionProbe />
      </EDSProvider>
    );
    expect(screen.getByTestId("probe")).toHaveTextContent("ltr/ltr");
  });
});
