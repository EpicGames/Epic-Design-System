import React from "react";
import { render, screen } from "@testing-library/react";
import ProgressIndicator from "@eds/react/ProgressIndicator";
import { commonTests } from "../../../../tests/common-test-utils";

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
});
