import React from "react";
import { jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { Box } from "./Box";

describe("Box", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("passes a11y test", async () => {
    const { container } = render(<Box>Box test</Box>);
    expect(await axe(container)).toHaveNoViolations();
  });

  describe("uses as prop correct", () => {
    it("as a", () => {
      const children = "My Box";
      const url = "www.test.com";
      render(
        <Box as="a" href={url}>
          {children}
        </Box>
      );
      const box = screen.getByText(children);
      expect(box.nodeName).toBe("A");
      expect(box).toHaveAttribute("href", url);
    });

    it("as button", async () => {
      const children = "My Box";
      const className = "demo-box";
      const mockOnClick = jest.fn();
      render(
        <Box as="button" className={className} onClick={mockOnClick}>
          {children}
        </Box>
      );
      const box = screen.getByText(children);
      expect(box.nodeName).toBe("BUTTON");
      expect(box).toHaveClass(className);
      await userEvent.click(box);
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it("as custom component", () => {
      const CustomComponent = ({ name }) => {
        return <h1>Hello {name}</h1>;
      };
      render(<Box as={CustomComponent} name="Jest"></Box>);
      expect(screen.getByText("Hello Jest")).toBeInTheDocument();
    });
  });
});
