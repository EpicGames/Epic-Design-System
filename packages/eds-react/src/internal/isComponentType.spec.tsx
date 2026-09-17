import React from "react";
import { isComponentType } from "./isComponentType";

// Mock components for testing
const SimpleComponent = () => <div>Simple</div>;
SimpleComponent.displayName = "SimpleComponent";

const AnotherComponent = () => <div>Another</div>;
AnotherComponent.displayName = "AnotherComponent";

const IconComponent = () => <div>Icon</div>;
IconComponent.displayName = "CustomIcon";

describe("isComponentType", () => {
  it("should match component by type", () => {
    const element = <SimpleComponent />;
    expect(isComponentType(element, { types: SimpleComponent })).toBe(true);
  });

  it("should not match different component type", () => {
    const element = <SimpleComponent />;
    expect(isComponentType(element, { types: AnotherComponent })).toBe(false);
  });

  it("should match component by displayName", () => {
    const element = <SimpleComponent />;
    expect(
      isComponentType(element, {
        types: AnotherComponent,
        displayNames: "SimpleComponent",
      })
    ).toBe(true);
  });

  it("should match multiple component types", () => {
    const element1 = <SimpleComponent />;
    const element2 = <AnotherComponent />;

    expect(
      isComponentType(element1, {
        types: [SimpleComponent, AnotherComponent],
      })
    ).toBe(true);

    expect(
      isComponentType(element2, {
        types: [SimpleComponent, AnotherComponent],
      })
    ).toBe(true);
  });

  it("should match multiple displayNames", () => {
    const element = <SimpleComponent />;

    expect(
      isComponentType(element, {
        displayNames: ["SimpleComponent", "AnotherComponent"],
      })
    ).toBe(true);
  });

  it("should match with custom displayName matcher", () => {
    const element = <IconComponent />;

    expect(
      isComponentType(element, {
        displayNameMatcher: name => name.endsWith("Icon"),
      })
    ).toBe(true);
  });

  it("should not match with custom displayName matcher that fails", () => {
    const element = <SimpleComponent />;

    expect(
      isComponentType(element, {
        displayNameMatcher: name => name.endsWith("Icon"),
      })
    ).toBe(false);
  });

  it("should return false for non-React elements", () => {
    expect(isComponentType(null, { types: SimpleComponent })).toBe(false);
    expect(isComponentType(undefined, { types: SimpleComponent })).toBe(false);
    expect(isComponentType("string", { types: SimpleComponent })).toBe(false);
    expect(isComponentType(123, { types: SimpleComponent })).toBe(false);
  });

  it("should return false when no matchers are provided", () => {
    const element = <SimpleComponent />;
    expect(isComponentType(element, {})).toBe(false);
  });

  it("should prioritize type match over displayName", () => {
    const element = <SimpleComponent />;

    expect(
      isComponentType(element, {
        types: SimpleComponent,
        displayNames: "WrongName",
      })
    ).toBe(true);
  });

  it("should match forwardRef components by displayName", () => {
    const ForwardRefComponent = React.forwardRef<HTMLDivElement>(
      (_props, ref) => <div ref={ref}>Forward Ref</div>
    );
    ForwardRefComponent.displayName = "ForwardRefComponent";

    const element = <ForwardRefComponent />;

    expect(
      isComponentType(element, {
        displayNames: "ForwardRefComponent",
      })
    ).toBe(true);
  });

  it("should match forwardRef components with displayName matcher", () => {
    const CustomIcon = React.forwardRef<HTMLDivElement>((_props, ref) => (
      <div ref={ref}>Custom Icon</div>
    ));
    CustomIcon.displayName = "CustomIcon";

    const element = <CustomIcon />;

    expect(
      isComponentType(element, {
        displayNameMatcher: name => name.endsWith("Icon"),
      })
    ).toBe(true);
  });
});
