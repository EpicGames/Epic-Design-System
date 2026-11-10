import React from "react";
import { render, screen } from "@testing-library/react";
import ProgressIndicator from "@epicgames/eds-react/ProgressIndicator";
import { commonTests } from "../../../../tests/common-test-utils";
import { progressIndicatorConstruction } from "./progressIndicatorConstruction";

commonTests(<ProgressIndicator label="Label" />);

describe("ProgressIndicator", () => {
  describe("linear variant", () => {
    it("renders with default role progressbar", () => {
      render(<ProgressIndicator label="Loading" value={50} />);
      expect(screen.getByRole("progressbar")).toBeInTheDocument();
    });

    it("renders with role meter", () => {
      render(<ProgressIndicator label="Disk usage" value={75} role="meter" />);
      expect(screen.getByRole("meter")).toBeInTheDocument();
    });

    it("renders indeterminate state when no value", () => {
      render(<ProgressIndicator label="Loading" />);
      const progressbar = screen.getByRole("progressbar");
      expect(progressbar).not.toHaveAttribute("aria-valuenow");
    });

    it("renders value label for linear variant", () => {
      render(<ProgressIndicator label="Loading" value={50} />);
      expect(screen.getByText("50%")).toBeInTheDocument();
    });

    it("renders custom valueFormatter", () => {
      render(
        <ProgressIndicator
          label="Loading"
          value={50}
          valueFormatter={v => `${v}/100`}
        />
      );
      expect(screen.getByText("50/100")).toBeInTheDocument();
    });

    it("does not render value label when value is undefined", () => {
      render(<ProgressIndicator label="Loading" />);
      expect(screen.queryByText("%")).not.toBeInTheDocument();
    });

    it("renders error state", () => {
      render(
        <ProgressIndicator label="Upload" value={50} error="Upload failed" />
      );
      expect(screen.getByText("Upload failed")).toBeInTheDocument();
    });

    it("renders with aria-valuetext", () => {
      render(
        <ProgressIndicator
          label="Loading"
          value={50}
          aria-valuetext="50 percent complete"
        />
      );
      expect(screen.getByRole("progressbar")).toHaveAttribute(
        "aria-valuetext",
        "50 percent complete"
      );
    });

    it("renders with custom max", () => {
      render(<ProgressIndicator label="Loading" value={50} max={200} />);
      expect(screen.getByRole("progressbar")).toHaveAttribute(
        "aria-valuemax",
        "200"
      );
    });
  });

  describe("circular variant", () => {
    it("renders circular variant", () => {
      render(
        <ProgressIndicator label="Loading" value={50} variant="circular" />
      );
      expect(screen.getByRole("progressbar")).toBeInTheDocument();
    });

    it("does not render value label for circular variant", () => {
      render(
        <ProgressIndicator label="Loading" value={50} variant="circular" />
      );
      // Circular variant should not show percentage text in the label area
      expect(screen.getByRole("progressbar")).toBeInTheDocument();
      expect(screen.queryByText("50%")).not.toBeInTheDocument();
    });
  });

  describe("accessibility", () => {
    it("accepts aria-label instead of label", () => {
      render(<ProgressIndicator aria-label="Loading progress" value={50} />);
      expect(screen.getByRole("progressbar")).toHaveAttribute(
        "aria-label",
        "Loading progress"
      );
    });

    it("accepts aria-labelledby", () => {
      render(
        <>
          <span id="my-label">Loading</span>
          <ProgressIndicator aria-labelledby="my-label" value={50} />
        </>
      );
      expect(screen.getByRole("progressbar")).toHaveAttribute(
        "aria-labelledby",
        "my-label"
      );
    });

    it("renders with aria-hidden", () => {
      const { container } = render(
        <ProgressIndicator aria-hidden value={50} />
      );
      // eslint-disable-next-line testing-library/no-node-access
      expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    });

    it("includes aria-describedby with error and custom describedby", () => {
      render(
        <ProgressIndicator
          label="Loading"
          value={50}
          error="Error occurred"
          aria-describedby="custom-desc"
        />
      );
      const progressbar = screen.getByRole("progressbar");
      const describedBy = progressbar.getAttribute("aria-describedby");
      expect(describedBy).toContain("custom-desc");
    });
  });

  describe("labelPosition", () => {
    // labelPosition controls whether the progress element is rendered
    // before or after the label. Compare the relative DOM order of the
    // progressbar and the label in each case.
    it("renders the progressbar before the label when labelPosition='start'", () => {
      render(
        <ProgressIndicator
          label="Loading"
          value={50}
          variant="circular"
          labelPosition="start"
        />
      );
      const progressbar = screen.getByRole("progressbar");
      const label = screen.getByText("Loading");
      // progressbar appears before the label in document order.
      expect(
        progressbar.compareDocumentPosition(label) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy();
    });

    it("renders the progressbar after the label when labelPosition is default", () => {
      render(
        <ProgressIndicator label="Loading" value={50} variant="circular" />
      );
      const progressbar = screen.getByRole("progressbar");
      const label = screen.getByText("Loading");
      expect(
        progressbar.compareDocumentPosition(label) &
          Node.DOCUMENT_POSITION_PRECEDING
      ).toBeTruthy();
    });
  });

  describe("indeterminate aria attributes", () => {
    it("omits aria-valuemin, aria-valuemax, and aria-valuenow together", () => {
      render(<ProgressIndicator label="Loading" />);
      const progressbar = screen.getByRole("progressbar");
      expect(progressbar).not.toHaveAttribute("aria-valuemin");
      expect(progressbar).not.toHaveAttribute("aria-valuemax");
      expect(progressbar).not.toHaveAttribute("aria-valuenow");
    });
  });
});

describe("progressIndicatorConstruction conformance", () => {
  const variants = ["linear", "circular"] as const;

  /* eslint-disable testing-library/no-container, testing-library/no-node-access */
  it.each(variants)("matches the rendered root for variant=%s", variant => {
    const { container } = render(
      <ProgressIndicator label="Loading" value={50} variant={variant} />
    );
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      progressIndicatorConstruction.root({ variant })
    );
  });

  it("matches the rendered label and valueLabel", () => {
    render(<ProgressIndicator label="Loading" value={50} />);
    const label = screen.getByText("Loading").parentElement;
    expect(label).toHaveAttribute("class", progressIndicatorConstruction.label);
    expect(screen.getByText("50%")).toHaveAttribute(
      "class",
      progressIndicatorConstruction.valueLabel()
    );
  });

  it("matches the rendered valueLabel in the error state", () => {
    render(
      <ProgressIndicator label="Loading" value={50} error="Upload failed" />
    );
    expect(screen.getByText("50%")).toHaveAttribute(
      "class",
      progressIndicatorConstruction.valueLabel({ error: true })
    );
  });

  it("matches the rendered helperText, helperTextContainer, and helperTextLabel", () => {
    render(
      <ProgressIndicator label="Loading" value={50} error="Upload failed" />
    );
    const helperTextLabel = screen.getByText("Upload failed");
    expect(helperTextLabel).toHaveAttribute(
      "class",
      progressIndicatorConstruction.helperTextLabel
    );
    const helperTextContainer = helperTextLabel.parentElement;
    expect(helperTextContainer).toHaveAttribute(
      "class",
      progressIndicatorConstruction.helperTextContainer
    );
    expect(helperTextContainer?.parentElement).toHaveAttribute(
      "class",
      progressIndicatorConstruction.helperText
    );
  });

  it("matches the rendered helperTextErrorIcon", () => {
    const { container } = render(
      <ProgressIndicator label="Loading" value={50} error="Upload failed" />
    );
    const icon = container.querySelector("[data-eds-icon]");
    expect(icon).toHaveAttribute(
      "class",
      progressIndicatorConstruction.helperTextErrorIcon
    );
  });

  it("matches the rendered circularRoot, circularTrack, and circularProgress", () => {
    render(<ProgressIndicator label="Loading" value={50} variant="circular" />);
    const circularRoot = screen.getByRole("progressbar");
    expect(circularRoot).toHaveAttribute(
      "class",
      progressIndicatorConstruction.circularRoot
    );
    const [track, progress] = circularRoot.children;
    expect(track).toHaveAttribute(
      "class",
      progressIndicatorConstruction.circularTrack
    );
    expect(progress).toHaveAttribute(
      "class",
      progressIndicatorConstruction.circularProgress()
    );
  });

  it("matches the rendered circularProgress while indeterminate", () => {
    render(<ProgressIndicator label="Loading" variant="circular" />);
    const [, progress] = screen.getByRole("progressbar").children;
    expect(progress).toHaveAttribute(
      "class",
      progressIndicatorConstruction.circularProgress({ indeterminate: true })
    );
  });

  it("matches the rendered linearTrack and linearProgress", () => {
    render(<ProgressIndicator label="Loading" value={50} />);
    const linearTrack = screen.getByRole("progressbar");
    expect(linearTrack).toHaveAttribute(
      "class",
      progressIndicatorConstruction.linearTrack
    );
    expect(linearTrack.firstElementChild).toHaveAttribute(
      "class",
      progressIndicatorConstruction.linearProgress()
    );
  });

  it("matches the rendered linearProgress in the error state", () => {
    render(
      <ProgressIndicator label="Loading" value={50} error="Upload failed" />
    );
    expect(screen.getByRole("progressbar").firstElementChild).toHaveAttribute(
      "class",
      progressIndicatorConstruction.linearProgress({ error: true })
    );
  });

  it("matches the rendered linearProgress while indeterminate", () => {
    render(<ProgressIndicator label="Loading" />);
    expect(screen.getByRole("progressbar").firstElementChild).toHaveAttribute(
      "class",
      progressIndicatorConstruction.linearProgress({ indeterminate: true })
    );
  });
  /* eslint-enable testing-library/no-container, testing-library/no-node-access */

  // None of `root`, `valueLabel`, or the linear `progress` recipe declare
  // compound variants, so there is no compound-variant case to cover here.
});
