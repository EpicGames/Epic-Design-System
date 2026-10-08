import { render, screen } from "@testing-library/react";
import React from "react";
import { commonTests } from "../../../../tests/common-test-utils";
import { Skeleton } from "./Skeleton";

commonTests(<Skeleton data-testid="skeleton" />);

describe("Skeleton", () => {
  describe("rectangle variant (default)", () => {
    it("renders with animation", () => {
      render(<Skeleton data-testid="skeleton" />);
      expect(screen.getByTestId("skeleton")).toBeInTheDocument();
    });
  });

  describe("circle variant", () => {
    it("renders circle variant", () => {
      render(<Skeleton data-testid="skeleton" variant="circle" />);
      expect(screen.getByTestId("skeleton")).toBeInTheDocument();
    });
  });

  describe("square variant", () => {
    it("renders square variant", () => {
      render(<Skeleton data-testid="skeleton" variant="square" />);
      expect(screen.getByTestId("skeleton")).toBeInTheDocument();
    });
  });

  describe("text variant", () => {
    it("renders text variant with default 3 lines", () => {
      const { container } = render(
        <Skeleton data-testid="skeleton" variant="text" />
      );
      // eslint-disable-next-line testing-library/no-node-access, testing-library/no-container
      const lines = container.querySelectorAll(
        "[data-testid='skeleton'] > div"
      );
      expect(lines).toHaveLength(3);
    });

    it("renders text variant with custom number of lines", () => {
      const { container } = render(
        <Skeleton data-testid="skeleton" variant="text" lines={5} />
      );
      // eslint-disable-next-line testing-library/no-node-access, testing-library/no-container
      const lines = container.querySelectorAll(
        "[data-testid='skeleton'] > div"
      );
      expect(lines).toHaveLength(5);
    });

    it("renders text variant with single line", () => {
      const { container } = render(
        <Skeleton data-testid="skeleton" variant="text" lines={1} />
      );
      // eslint-disable-next-line testing-library/no-node-access, testing-library/no-container
      const lines = container.querySelectorAll(
        "[data-testid='skeleton'] > div"
      );
      expect(lines).toHaveLength(1);
    });
  });

  describe("styling", () => {
    it("can render with custom dimensions via style", () => {
      render(
        <Skeleton
          data-testid="skeleton"
          style={{ width: "200px", height: "20px" }}
        />
      );
      const element = screen.getByTestId("skeleton");
      expect(element).toHaveStyle({ width: "200px", height: "20px" });
    });
  });
});
