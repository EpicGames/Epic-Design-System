import fs from "fs";
import path from "path";
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AlertInline from "@epicgames/eds-react/AlertInline";
import XMarkCircleFilledIcon from "@epicgames/eds-react/icons/XMarkCircleFilledIcon";
import ExclamationTriangleFilledIcon from "@epicgames/eds-react/icons/ExclamationTriangleFilledIcon";
import { commonTests } from "../../../../tests/common-test-utils";
import { xButtonConstruction } from "../XButton/xButtonConstruction";
import { alertInlineConstruction } from "./alertInlineConstruction";

// Extract the canonical `d` path data for an icon component so icon assertions
// compare against the shipped glyph rather than a hardcoded (and rot-prone)
// path string.
const iconPathData = (Icon: React.ElementType): string => {
  const { container, unmount } = render(<Icon />);
  // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
  const d = container.querySelector("path")?.getAttribute("d") ?? "";
  unmount();
  return d;
};

commonTests(
  <AlertInline
    title="Alert title"
    message="Alert message"
    isDismissable
    closeLabel="Close alert"
  />
);

it("applies className to the parent element", () => {
  const testClassName = "testClassName";
  const { container } = render(
    <AlertInline message="Alert message" className={testClassName} />
  );
  // eslint-disable-next-line testing-library/no-node-access
  expect((container.firstChild as HTMLElement)?.classList).toContain(
    testClassName
  );
});

it("calls onClose when close button is clicked", async () => {
  const onClose = jest.fn();
  const closeLabel = "Close alert";
  render(
    <AlertInline
      message="Alert message"
      isDismissable
      onClose={onClose}
      closeLabel={closeLabel}
    />
  );
  await userEvent.click(screen.getByLabelText(closeLabel));
  expect(onClose).toHaveBeenCalledTimes(1);
});

describe("AlertInline status variants", () => {
  it("renders informational status with role=status", () => {
    render(<AlertInline message="Info message" status="informational" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders success status with role=status", () => {
    render(<AlertInline message="Success message" status="success" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders warning status with role=alert", () => {
    render(<AlertInline message="Warning message" status="warning" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("renders critical status with role=alert", () => {
    render(<AlertInline message="Critical message" status="critical" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("renders critical status with the X-in-circle icon, not the triangle", () => {
    const xMarkPath = iconPathData(XMarkCircleFilledIcon);
    const trianglePath = iconPathData(ExclamationTriangleFilledIcon);

    const { container } = render(
      <AlertInline message="Critical message" status="critical" />
    );

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const iconEl = container.querySelector("svg[data-eds-icon] path");
    const renderedPath = iconEl?.getAttribute("d");

    // Per design, critical renders the filled X-in-circle glyph.
    expect(renderedPath).toBe(xMarkPath);
    expect(renderedPath).not.toBe(trianglePath);
  });
});

describe("AlertInline emphasis variants", () => {
  it("renders distinct classes for high vs low emphasis", () => {
    // Render both emphasis variants and assert their root classNames differ,
    // proving the `emphasis` prop drives a recipe variant change.
    const { container: highContainer, unmount } = render(
      <AlertInline
        message="Alert message"
        emphasis="high"
        isDismissable
        closeLabel="Close"
        onClose={jest.fn()}
      />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const highClass = (highContainer.firstChild as HTMLElement).className;
    unmount();

    const { container: lowContainer } = render(
      <AlertInline message="Alert message" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const lowClass = (lowContainer.firstChild as HTMLElement).className;
    expect(highClass).not.toBe(lowClass);
  });
});

describe("AlertInline theme-token regression", () => {
  // Vanilla-Extract emits static CSS from this `.css.ts` source at build,
  // so the .ts file IS the build-time CSS contract. JSDOM does not surface
  // `@supports` rule contents reliably, so we assert against the source.
  //
  // Both halves of the fix must remain present:
  //   1. A base `rgba(...)` declaration — required so the Launcher CEF
  //      runtime (no `color-mix()` parser) keeps rendering today's look.
  //   2. A `@supports (color: color-mix(...))` override with
  //      `themeVars.color.foreground.<status>` — required so browsers
  //      that flip `lightModeClass` get theme-aware colors and pass
  //      WCAG 1.4.11.
  // Reintroducing one-sided rgba (no override) would silently break light
  // mode contrast; dropping the rgba (color-mix-only) would silently break
  // Launcher. Either regression fails this test.
  const cssSource = fs.readFileSync(
    path.join(__dirname, "AlertInline.css.ts"),
    "utf8"
  );

  it.each(["accent", "success", "warning", "critical"] as const)(
    "low-emphasis status uses themeVars.color.foreground.%s inside @supports color-mix",
    statusToken => {
      // Capture every @supports block in the file (multi-line, lazy).
      const supportsBlocks = cssSource.match(
        /"@supports"\s*:\s*\{[\s\S]*?\}\s*,/g
      );
      expect(supportsBlocks).not.toBeNull();
      const matchingBlock = supportsBlocks!.find(
        block =>
          /color-mix\(\s*in srgb/.test(block) &&
          block.includes(`themeVars.color.foreground.${statusToken}`)
      );
      expect(matchingBlock).toBeDefined();
    }
  );

  it("each low-emphasis compound variant keeps a base palette-alpha fallback for non-color-mix runtimes (Launcher)", () => {
    // Count the base (outside-@supports) borderColor declarations — one per
    // status (4 total). The fallback uses `themeVars.color.transparent
    // .paletteAlpha.<color>["040"]` so the Launcher CEF runtime (no
    // `color-mix()` parser) still renders the dark-mode-tuned border.
    const matches =
      cssSource.match(
        /borderColor:\s*themeVars\.color\.transparent\.paletteAlpha\./g
      ) ?? [];
    expect(matches.length).toBe(4);
  });
});

describe("AlertInline content", () => {
  it("renders title with message", () => {
    render(<AlertInline title="Alert title" message="Alert message" />);
    expect(screen.getByText("Alert title")).toBeInTheDocument();
    expect(screen.getByText("Alert message")).toBeInTheDocument();
  });

  it("renders without title", () => {
    render(<AlertInline message="Alert message" />);
    expect(screen.getByText("Alert message")).toBeInTheDocument();
  });

  it("renders a single link", () => {
    render(
      <AlertInline
        message="Alert message"
        links={<a href="https://example.com">Learn more</a>}
      />
    );
    expect(screen.getByText("Learn more")).toBeInTheDocument();
  });

  it("renders multiple links as array", () => {
    render(
      <AlertInline
        message="Alert message"
        links={[
          <a key="1" href="https://example.com">
            Link 1
          </a>,
          <a key="2" href="https://example.com">
            Link 2
          </a>,
        ]}
      />
    );
    expect(screen.getByText("Link 1")).toBeInTheDocument();
    expect(screen.getByText("Link 2")).toBeInTheDocument();
  });

  it("renders without any <a> when no links are passed", () => {
    render(<AlertInline message="Alert message" />);
    // Absence of anchor elements is the observable signal that no links
    // were rendered — `container.firstChild` is trivially present.
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});

describe("AlertInline message line-length cap", () => {
  // Vanilla-Extract emits static CSS from this `.css.ts` source at build, so
  // the `.ts` file is the build-time CSS contract; JSDOM does not apply the
  // generated stylesheet. Assert the cap against the source.
  const cssSource = fs.readFileSync(
    path.join(__dirname, "AlertInline.css.ts"),
    "utf8"
  );

  it("caps the reading column (contentContainer) at max-width 90ch", () => {
    // The contentContainer holds the title, message, and links — capping it
    // (not the root box) keeps the alert full-width while limiting line length.
    const block = cssSource.match(
      /export const contentContainer = style\(\{[\s\S]*?\}\);/
    )?.[0];
    expect(block).toBeDefined();
    expect(block).toMatch(/maxWidth:\s*"90ch"/);
  });

  it("keeps the dismiss button trailing-aligned via auto inline-start margin", () => {
    const block = cssSource.match(
      /export const buttonContainer = style\(\{[\s\S]*?\}\);/
    )?.[0];
    expect(block).toBeDefined();
    expect(block).toMatch(/marginInlineStart:\s*"auto"/);
  });

  it("leading-aligns row content so the status icon is not centered", () => {
    expect(cssSource).toMatch(/justifyContent:\s*"flex-start"/);
    expect(cssSource).not.toMatch(/justifyContent:\s*"center"/);
  });
});

describe("alertInlineConstruction conformance", () => {
  const statuses = ["informational", "success", "warning", "critical"] as const;
  const emphases = ["low", "high"] as const;
  const combos = statuses.flatMap(status =>
    emphases.map(emphasis => ({ status, emphasis }))
  );

  it.each(combos)(
    // Every combination below hits a compound-variant entry — `status` ×
    // `emphasis` has no combination that isn't one.
    "matches the rendered root for status=$status emphasis=$emphasis",
    ({ status, emphasis }) => {
      const { container } = render(
        <AlertInline message="Message" status={status} emphasis={emphasis} />
      );
      // eslint-disable-next-line testing-library/no-node-access
      expect(container.firstElementChild).toHaveAttribute(
        "class",
        alertInlineConstruction.root({ status, emphasis })
      );
    }
  );

  it.each(combos)(
    "matches the rendered icon, title, and message for status=$status emphasis=$emphasis",
    ({ status, emphasis }) => {
      const { container } = render(
        <AlertInline
          title="Title"
          message="Message"
          status={status}
          emphasis={emphasis}
        />
      );
      expect(screen.getByText("Title")).toHaveAttribute(
        "class",
        alertInlineConstruction.title
      );
      expect(screen.getByText("Message")).toHaveAttribute(
        "class",
        alertInlineConstruction.message
      );
      expect(
        // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
        container.querySelector("svg[data-eds-icon]")
      ).toHaveAttribute("class", alertInlineConstruction.icon);
    }
  );

  it.each(["low", "high"] as const)(
    "matches the rendered dismiss button and its container for emphasis=%s",
    emphasis => {
      render(
        <AlertInline
          message="Message"
          emphasis={emphasis}
          isDismissable
          onClose={jest.fn()}
          closeLabel="Close"
        />
      );
      const dismissButton = screen.getByLabelText("Close");
      expect(dismissButton).toHaveAttribute(
        "class",
        xButtonConstruction.root({ size: "md", inverse: emphasis === "high" })
      );
      // eslint-disable-next-line testing-library/no-node-access
      expect(dismissButton.parentElement).toHaveAttribute(
        "class",
        alertInlineConstruction.buttonContainer
      );
    }
  );

  it("matches the rendered contentContainer", () => {
    const { container } = render(
      <AlertInline title="Title" message="Message" />
    );
    // contentContainer is the icon's next sibling and wraps title, message,
    // and links.
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const icon = container.querySelector("svg[data-eds-icon]");
    // eslint-disable-next-line testing-library/no-node-access
    expect(icon?.nextElementSibling).toHaveAttribute(
      "class",
      alertInlineConstruction.contentContainer
    );
  });

  it("matches the rendered titleContainer and messageContainer", () => {
    render(<AlertInline title="Title" message="Message" />);
    // eslint-disable-next-line testing-library/no-node-access
    expect(screen.getByText("Title").parentElement).toHaveAttribute(
      "class",
      alertInlineConstruction.titleContainer
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(screen.getByText("Message").parentElement).toHaveAttribute(
      "class",
      alertInlineConstruction.messageContainer
    );
  });

  it("matches the rendered linkContainer and link", () => {
    render(
      <AlertInline
        message="Message"
        links={<a href="https://example.com">Learn more</a>}
      />
    );
    const linkEl = screen.getByText("Learn more");
    // With no consumer className, AlertInline's own contribution is the
    // complete value — see the `links` bullet in alertInlineConstruction's
    // "DOM requirements" for composing with a real `Link` element.
    expect(linkEl).toHaveAttribute("class", alertInlineConstruction.link);
    // eslint-disable-next-line testing-library/no-node-access
    expect(linkEl.parentElement).toHaveAttribute(
      "class",
      alertInlineConstruction.linkContainer
    );
  });

  it("declares the icon-size custom property AlertInline assigns", () => {
    const { container } = render(<AlertInline message="Message" />);
    const customProperty = /^var\((--[^)]+)\)$/.exec(
      alertInlineConstruction.vars.iconSize
    )?.[1];
    expect(customProperty).toBeDefined();
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const icon = container.querySelector<HTMLElement>("svg[data-eds-icon]");
    expect(icon?.style.getPropertyValue(customProperty!)).not.toBe("");
  });
});
