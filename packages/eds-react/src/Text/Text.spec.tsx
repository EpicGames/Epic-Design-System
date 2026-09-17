import { render, screen } from "@testing-library/react";
import React from "react";
import Text from "@eds/react/Text";
import { text } from "../internal/testData";
import { commonTests } from "../../../../tests/common-test-utils";
import { textConstruction } from "./textConstruction";
import { textClasses } from "./textClasses.css";

commonTests(<Text variant="uiMD">{text}</Text>);

it("can be overridden", () => {
  render(
    <Text as="h1" variant="headingXL">
      {text}
    </Text>
  );
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H1");
});

it("heading4XL", () => {
  render(<Text variant="heading4XL">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H1");
});
it("heading3XL", () => {
  render(<Text variant="heading3XL">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H1");
});
it("heading2XL", () => {
  render(<Text variant="heading2XL">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H2");
});
it("headingXL", () => {
  render(<Text variant="headingXL">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H3");
});
it("headingLG", () => {
  render(<Text variant="headingLG">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H4");
});
it("headingMD", () => {
  render(<Text variant="headingMD">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H5");
});
it("headingSM", () => {
  render(<Text variant="headingSM">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H6");
});
it("paragraphLG", () => {
  render(<Text variant="paragraphLG">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("P");
});
it("paragraphMD", () => {
  render(<Text variant="paragraphMD">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("P");
});
it("paragraphSM", () => {
  render(<Text variant="paragraphSM">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("P");
});
it("uiLG", () => {
  render(<Text variant="uiLG">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("SPAN");
});
it("uiMD", () => {
  render(<Text variant="uiMD">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("SPAN");
});
it("uiSM", () => {
  render(<Text variant="uiSM">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("SPAN");
});
it("eyebrowMD", () => {
  render(<Text variant="eyebrowMD">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("SPAN");
});
it("eyebrowSM", () => {
  render(<Text variant="eyebrowSM">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("SPAN");
});

it("code-block wraps children in code element", () => {
  render(<Text variant="code-block">{text}</Text>);
  // eslint-disable-next-line testing-library/no-node-access
  const preEl = screen.getByText(text).closest("pre");
  expect(preEl).toBeInTheDocument();
  // eslint-disable-next-line testing-library/no-node-access
  expect(preEl?.querySelector("code")).toBeInTheDocument();
});

it("code-inline renders as code element", () => {
  render(<Text variant="code-inline">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("CODE");
});

it("logs error when marginBlockEnd used with non-paragraph variant", () => {
  const consoleSpy = jest.spyOn(console, "error").mockImplementation();
  render(
    <Text variant="uiMD" marginBlockEnd>
      {text}
    </Text>
  );
  expect(consoleSpy).toHaveBeenCalledWith(
    "Text:",
    expect.arrayContaining([
      expect.stringContaining(
        "`marginBlockEnd` is supported only in paragraphs"
      ),
    ])
  );
  consoleSpy.mockRestore();
});

it("allows marginBlockEnd with paragraph variants", () => {
  render(
    <Text variant="paragraphMD" marginBlockEnd>
      {text}
    </Text>
  );
  expect(screen.getByText(text)).toBeInTheDocument();
});

// The inline-link selector in `Link/Link.css.ts` lists the `Text` recipe base
// class as a prose context, which is what keeps a `Link` inline inside a `Text`
// whose rendered element is not itself in the prose element list. These are the
// cases that entry protects, so they must keep the recipe base class and must
// not render a `table` element (the selector's `:not(table)` guard, which
// excludes EDS `Table` roots).
describe("inline-link prose context", () => {
  it.each([
    [
      "div",
      <Text as="div" variant="uiMD" key="div">
        {text}
      </Text>,
      "DIV",
    ],
    [
      "summary",
      <Text as="summary" variant="uiMD" key="summary">
        {text}
      </Text>,
      "SUMMARY",
    ],
  ])("Text as=%s carries the Text recipe base class", (_name, element, tag) => {
    render(element);
    const textEl = screen.getByText(text);
    expect(textEl.nodeName).toBe(tag);
    expect(textEl).toHaveClass(textClasses.root);
  });

  it("code-block carries the Text recipe base class on its pre", () => {
    render(<Text variant="code-block">{text}</Text>);
    // eslint-disable-next-line testing-library/no-node-access
    const preEl = screen.getByText(text).closest("pre");
    expect(preEl).toBeInTheDocument();
    expect(preEl).toHaveClass(textClasses.root);
  });
});

describe("class contract conformance", () => {
  it("matches the construction across variants and colors", () => {
    render(
      <Text variant="uiSM" color="critical">
        contract
      </Text>
    );
    expect(screen.getByText("contract")).toHaveAttribute(
      "class",
      textConstruction.root({ variant: "uiSM", color: "critical" })
    );
  });

  it("matches the construction with defaults applied", () => {
    render(<Text variant="paragraphMD">defaults</Text>);
    expect(screen.getByText("defaults")).toHaveAttribute(
      "class",
      textConstruction.root({ variant: "paragraphMD" })
    );
  });

  it("flat variant classes are single, selector-safe names present on the element", () => {
    render(<Text variant="uiLG">flat</Text>);
    const el = screen.getByText("flat");
    expect(textClasses.variant.uiLG).not.toContain(" ");
    expect(el).toHaveClass(textClasses.variant.uiLG);
    expect(textClasses.root).not.toContain(" ");
    expect(el).toHaveClass(textClasses.root);
  });

  it("the construction carries the composed base the flat class cannot", () => {
    // family/weight/antialiasing live in classes composed into each ramp; the
    // complete applied value must therefore be more than the flat single name.
    const applied = textConstruction.root({ variant: "uiSM" });
    expect(applied.split(" ")).toContain(textClasses.variant.uiSM);
    expect(applied.split(" ").length).toBeGreaterThan(2);
  });
});
