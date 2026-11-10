import React from "react";
import { render, screen } from "@testing-library/react";
import Card from "@epicgames/eds-react/Card";
import { commonTests } from "../../../../tests/common-test-utils";

const template = (
  <Card
    clickOverlayProps={{ href: "" }}
    title="Title"
    imageMode="single"
    images={<img src="" alt="" />}
  />
);

commonTests(template);

describe("Card accessibility", () => {
  it("applies aria-label to clickable overlay", () => {
    render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        images={<img src="" alt="Game" />}
        aria-label="Featured game: Space Adventure"
      />
    );

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute(
      "aria-label",
      "Featured game: Space Adventure"
    );
  });

  it("renders title as h2 by default", () => {
    render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        images={<img src="" alt="Game" />}
      />
    );

    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent("Game Title");
  });

  it("renders title with custom heading level", () => {
    render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        titleLevel="h3"
        images={<img src="" alt="Game" />}
      />
    );

    const heading = screen.getByRole("heading", { level: 3 });
    expect(heading).toHaveTextContent("Game Title");
  });

  it("links description to clickable overlay via aria-describedby", () => {
    render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        description="An exciting adventure game"
        images={<img src="" alt="Game" />}
      />
    );

    const link = screen.getByRole("link");
    const describedbyId = link.getAttribute("aria-describedby");

    expect(describedbyId).toBeTruthy();

    const description = screen.getByText("An exciting adventure game");
    expect(description).toHaveAttribute("id", describedbyId);
  });

  it("does not apply aria-describedby when no description", () => {
    render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        images={<img src="" alt="Game" />}
      />
    );

    const link = screen.getByRole("link");
    expect(link).not.toHaveAttribute("aria-describedby");
  });
});

describe("Card loading state", () => {
  it("renders skeleton when loading is true", () => {
    render(<Card loading loadingLabel="Loading game" />);

    expect(screen.getByText("Loading game")).toBeInTheDocument();
  });

  it("does not render images when loading", () => {
    render(<Card loading loadingLabel="Loading game" />);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders aria-busy on click overlay when loading", () => {
    const { container } = render(<Card loading loadingLabel="Loading game" />);

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const busyEl = container.querySelector("[aria-busy='true']");
    expect(busyEl).toBeInTheDocument();
  });
});

describe("Card variants and content", () => {
  it("renders eyebrow text", () => {
    render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        images={<img src="" alt="Game" />}
        eyebrow="NEW"
      />
    );

    expect(screen.getByText("NEW")).toBeInTheDocument();
  });

  it("does not render eyebrow when loading", () => {
    render(<Card loading loadingLabel="Loading" eyebrow="NEW" />);

    expect(screen.queryByText("NEW")).not.toBeInTheDocument();
  });

  it("renders customContent", () => {
    render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        images={<img src="" alt="Game" />}
        customContent={<span data-testid="custom">Custom</span>}
      />
    );

    expect(screen.getByTestId("custom")).toBeInTheDocument();
  });

  it("does not render customContent when loading", () => {
    render(
      <Card
        loading
        loadingLabel="Loading"
        customContent={<span data-testid="custom">Custom</span>}
      />
    );

    expect(screen.queryByTestId("custom")).not.toBeInTheDocument();
  });

  it("renders with variant solid and applies a different class than default", () => {
    const { container: solidContainer } = render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        images={<img src="" alt="Game" />}
        variant="solid"
      />
    );
    const { container: defaultContainer } = render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        images={<img src="" alt="Game" />}
      />
    );

    // eslint-disable-next-line testing-library/no-node-access
    const solidRoot = solidContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(solidRoot).toBeInTheDocument();
    expect(solidRoot.className).not.toBe(defaultRoot.className);
  });

  it("renders description text", () => {
    render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        images={<img src="" alt="Game" />}
        description="An adventure game"
      />
    );

    expect(screen.getByText("An adventure game")).toBeInTheDocument();
  });

  it("renders without description", () => {
    render(
      <Card
        clickOverlayProps={{ href: "#" }}
        title="Game Title"
        images={<img src="" alt="Game" />}
      />
    );

    expect(screen.queryByText("An adventure game")).not.toBeInTheDocument();
  });
});
